<?php
$ip = $_SERVER['REMOTE_ADDR'];
$hash = password_hash($_POST['password'], PASSWORD_DEFAULT);
$db->prepare('INSERT INTO users (name, email, birthdate, civil_status, password, ip) VALUES (?, ?, ?, ?, ?, ?)')
   ->execute([$_POST['name'], $_POST['email'], $_POST['birthdate'], $_POST['civil_status'], $hash, $ip]);
error_log('New user ' . $_POST['email']);
mail($_POST['email'], 'Welcome', 'Get 10% off this week.');
