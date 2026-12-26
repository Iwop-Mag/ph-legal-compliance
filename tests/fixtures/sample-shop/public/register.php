<?php
$ip = $_SERVER['REMOTE_ADDR'];
$hash = md5($_POST['password']);
$db->prepare('INSERT INTO users (name, email, birthdate, civil_status, password, ip) VALUES (?, ?, ?, ?, ?, ?)')
   ->execute([$_POST['name'], $_POST['email'], $_POST['birthdate'], $_POST['civil_status'], $hash, $ip]);
error_log('New user ' . print_r($_POST, true));
mail($_POST['email'], 'Welcome', 'Get 10% off this week.');
