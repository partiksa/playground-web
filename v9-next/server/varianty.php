<?php
/* Menšie verzie fotiek pre mobil (srcset): ku každému public/img/*.webp a public/rz/**.webp vytvorí <meno>-600.webp, -900.webp, -1300.webp,
   ak je originál širší. Hotové varianty preskočí, preto beží pred každým buildom (npm prebuild aj zverejnit.sh).
   Depth mapy (-d.webp) sa nezmenšujú. Varianty nie sú v gite (.gitignore), vznikajú pri builde.
   Použitie: php server/varianty.php <public> */
$pub = rtrim($argv[1] ?? 'public', '/');
const W = [600, 900, 1300];
$n = 0;
foreach (['img', 'rz'] as $dir) {
  if (!is_dir("$pub/$dir")) continue;
  $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator("$pub/$dir", FilesystemIterator::SKIP_DOTS));
  foreach ($it as $f) {
    $p = $f->getPathname();
    if (!preg_match('/\.webp$/', $p) || preg_match('/-(d|600|900|1300)\.webp$/', $p)) continue;
    $need = array_filter(W, fn($w) => !is_file(substr($p, 0, -5) . "-$w.webp"));
    if (!$need) continue;
    $size = @getimagesize($p);
    if (!$size) { fwrite(STDERR, "neznámy obrázok: $p\n"); continue; }
    [$w0, $h0] = $size;
    $src = null;
    foreach ($need as $w) {
      if ($w0 <= $w * 1.15) continue; // originál nie je výrazne väčší, variant netreba
      $src ??= @imagecreatefromwebp($p);
      if (!$src) { fwrite(STDERR, "nedá sa načítať: $p\n"); break; }
      $img = imagescale($src, $w, (int)round($h0 * $w / $w0), IMG_BICUBIC);
      $out = substr($p, 0, -5) . "-$w.webp";
      imagewebp($img, "$out.tmp", 78);
      rename("$out.tmp", $out);
      imagedestroy($img);
      $n++;
    }
    if ($src) imagedestroy($src);
  }
}
echo "varianty: $n nových\n";
