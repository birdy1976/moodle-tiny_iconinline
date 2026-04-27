<?php
namespace tiny_iconinline;

use editor_tiny\plugin;
use editor_tiny\plugin_with_buttons;

class plugininfo extends plugin implements plugin_with_buttons {

    public const PLUGIN_NAME = 'tiny_iconinline';

    public static function get_available_buttons(): array {
        return ['tiny_iconinline_toggle'];
    }

    public static function get_base_dir(): string {
        global $CFG;
        $dir = str_replace($CFG->dirroot, '', realpath(__DIR__));
        return substr($dir, 0, strrpos($dir, DIRECTORY_SEPARATOR));
    }
}
