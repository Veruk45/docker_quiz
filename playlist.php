<?php
$folder = "resource/";
$files = glob($folder . "*.mp3");
$playlist = [];
foreach ($files as $file) {
    $playlist[] = basename($file);
}
header("Content-Type: application/json");
echo json_encode($playlist);
?>
