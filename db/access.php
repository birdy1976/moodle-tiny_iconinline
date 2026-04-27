<?php
defined('MOODLE_INTERNAL') || die();

$capabilities = [
    'tiny/iconinline:use' => [
        'captype'      => 'read',
        'contextlevel' => CONTEXT_MODULE,
        'archetypes'   => [
            'editingteacher' => CAP_ALLOW,
        ],
    ],
];
