<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Public Registration
    |--------------------------------------------------------------------------
    |
    | Portfolio installs are single-owner by default. Set this to true only
    | when you intentionally want visitors to create their own accounts.
    |
    */

    'allow_registration' => (bool) env('PORTFOLIO_ALLOW_REGISTRATION', false),

];
