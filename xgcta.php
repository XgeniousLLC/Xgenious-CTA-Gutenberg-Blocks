<?php
/**
 * Plugin Name: XG CTA Blocks
 * Plugin URI: https://xgenious.com/
 * Description: Custom Call-to-Action blocks for Gutenberg editor.
 * Version: 1.0.0
 * Author: Xgenious
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: xgcta
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

define('XGCTA_PLUGIN_URL', plugin_dir_url(__FILE__));
define('XGCTA_PLUGIN_PATH', plugin_dir_path(__FILE__));

class XGCTABlocks {
    
    public function __construct() {
        add_action('init', array($this, 'register_blocks'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
    }
    
    public function register_blocks() {
        // Register the block category
        add_filter('block_categories_all', array($this, 'register_block_category'), 10, 2);
        
        // Register the CTA Inline block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-inline');
        
        // Register the CTA Sidebar block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-sidebar');
        
        // Register the CTA Text Link block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-text-link');
        
        // Register the CTA Newsletter block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-newsletter');
        
        // Register the CTA Floating Bar block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-floating-bar');
        
        // Register the CTA Testimonial block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-testimonial');
        
        // Register the CTA Problem Solution block
        register_block_type(XGCTA_PLUGIN_PATH . 'src/blocks/cta-problem-solution');
    }
    
    public function register_block_category($categories, $post) {
        // Create the Xgenious category
        $xgenious_category = array(
            'slug'  => 'xgenious-blocks',
            'title' => __('Xgenious Blocks', 'xgcta'),
            'icon'  => 'megaphone',
        );
        
        // Insert at the beginning of the array to make it appear at the top
        array_unshift($categories, $xgenious_category);
        
        return $categories;
    }
    
    public function enqueue_frontend_assets() {
        // Enqueue frontend styles if they exist
        $style_path = XGCTA_PLUGIN_PATH . 'build/cta-inline/style-index.css';
        if (file_exists($style_path)) {
            wp_enqueue_style(
                'xgcta-frontend-style',
                XGCTA_PLUGIN_URL . 'build/cta-inline/style-index.css',
                array(),
                filemtime($style_path)
            );
        }
    }
}

// Initialize the plugin
new XGCTABlocks();