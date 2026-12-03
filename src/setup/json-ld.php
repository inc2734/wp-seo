<?php
/**
 * @package inc2734/wp-seo
 * @author inc2734
 * @license GPL-2.0+
 */

/**
 * Print structured data (JSON+LD)
 *
 * @return void
 */
add_action(
	'wp_head',
	function () {
		if ( ! apply_filters( 'inc2734_wp_seo_use_json_ld', false ) ) {
			return;
		}

		$ogp       = new \Inc2734\WP_OGP\Bootstrap();
		$publisher = array(
			'@type' => 'Organization',
			'url'   => home_url(),
			'name'  => $ogp->get_site_name(),
		);
		$logo_url  = esc_url_raw( (string) wp_get_attachment_image_url( get_theme_mod( 'custom_logo' ), 'full' ) );

		if ( $logo_url ) {
			$publisher['logo'] = array(
				'@type' => 'ImageObject',
				'url'   => $logo_url,
			);
		}

		if ( is_singular() && ! is_front_page() ) {
			if ( is_singular( 'post' ) ) {
				$type = 'BlogPosting';
			} else {
				$type = 'Article';
			}

			$json_ld = array(
				'@context'         => 'http://schema.org',
				'@type'            => $type,
				'headline'         => $ogp->get_title(),
				'author'           => array(
					'@type' => 'Person',
					'name'  => get_the_author(),
				),
				'publisher'        => $publisher,
				'mainEntityOfPage' => array(
					'@type' => 'WebPage',
					'@id'   => $ogp->get_url(),
				),
				'datePublished'    => get_the_time( 'c' ),
				'dateModified'     => get_the_modified_time( 'c' ),
				'description'      => $ogp->get_description(),
			);

			$image_url = esc_url_raw( (string) $ogp->get_image() );
			if ( $image_url ) {
				$json_ld['image'] = array(
					'@type' => 'ImageObject',
					'url'   => $image_url,
				);
			}

			$author_url = get_the_author_meta( 'url' );
			if ( $author_url ) {
				$json_ld['author']['url'] = $author_url;
			}
		} else {
			$json_ld = array(
				'@context'  => 'http://schema.org',
				'@type'     => 'WebSite',
				'publisher' => $publisher,
			);
		}

		$json_ld = apply_filters( 'inc2734_wp_seo_json_ld', $json_ld );

		if ( ! $json_ld ) {
			return;
		}
		?>
		<script type="application/ld+json">
			<?php echo wp_json_encode( $json_ld ); ?>
		</script>
		<?php
	}
);
