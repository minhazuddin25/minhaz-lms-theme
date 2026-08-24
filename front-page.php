<?php
/**
 * Front page template.
 *
 * WordPress loads this template for both front-page settings: a static page and
 * "Your latest posts". The sections below therefore render outside the main loop
 * so they output exactly once, whatever the main query contains.
 *
 * @package Minhaz_LMS
 */

get_header();

// Only a static front page has a page to display; set it up so the content
// section below can safely call the_content().
if ( is_page() && have_posts() ) {
	the_post();
}
?>
	<?php get_template_part( 'template-parts/front-page/hero' ); ?>
	<?php get_template_part( 'template-parts/front-page/trust-statistics' ); ?>
	<?php get_template_part( 'template-parts/front-page/learning-benefits' ); ?>
	<?php get_template_part( 'template-parts/front-page/featured-courses' ); ?>
	<?php get_template_part( 'template-parts/front-page/featured-posts' ); ?>
	<?php get_template_part( 'template-parts/front-page/topic-categories' ); ?>
	<?php get_template_part( 'template-parts/front-page/featured-author' ); ?>
	<?php get_template_part( 'template-parts/front-page/testimonial' ); ?>
	<?php get_template_part( 'template-parts/front-page/final-cta' ); ?>
<?php if ( is_page() ) : ?>
	<?php get_template_part( 'template-parts/front-page/content' ); ?>
<?php endif; ?>
<?php get_footer(); ?>
