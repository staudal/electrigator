<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('map', function () {
        return Inertia::render('map');
    })->name('map');

    Route::get('vehicles', function () {
        return Inertia::render('vehicles');
    })->name('vehicles');
});

require __DIR__.'/settings.php';
