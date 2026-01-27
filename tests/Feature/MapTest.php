<?php

use App\Models\User;

test('guests are redirected to the login page', function () {
    $this->get(route('map'))->assertRedirect(route('login'));
});

test('authenticated users can visit the map', function () {
    $this->actingAs($user = User::factory()->create());

    $this->get(route('map'))->assertOk();
});
