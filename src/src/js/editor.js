import { registerPlugin } from '@wordpress/plugins';
import { PluginDocumentSettingPanel } from '@wordpress/editor';
import { useEntityProp } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

import {
	TextareaControl,
	ToggleControl,
	BaseControl,
	__experimentalVStack as VStack,
} from '@wordpress/components';

const PluginSEOPanel = () => {
	const postType = useSelect(
		( select ) => select( 'core/editor' ).getCurrentPostType(),
		[]
	);

	const [ meta, setMeta ] = useEntityProp( 'postType', postType, 'meta' );

	const description = meta?.[ 'wp-seo-meta-description' ];
	const robots = meta?.[ 'wp-seo-meta-robots' ];

	return (
		typeof description === 'string' &&
		Array.isArray( robots ) && (
			<PluginDocumentSettingPanel name="inc2734-wp-seo-panel" title="SEO">
				<VStack spacing="16px">
					<TextareaControl
						__nextHasNoMarginBottom
						label="Meta description"
						value={ description }
						onChange={ ( value ) =>
							setMeta( {
								...meta,
								'wp-seo-meta-description': value,
							} )
						}
					/>

					<BaseControl
						__nextHasNoMarginBottom
						label="Meta robots"
						id="inc2734-wp-seo-meta-robots"
					>
						<VStack>
							<ToggleControl
								__nextHasNoMarginBottom
								label="noindex"
								checked={ robots.includes( 'noindex' ) }
								onChange={ ( value ) => {
									let newRobots = [ ...robots ];
									if ( value ) {
										if (
											! newRobots.includes( 'noindex' )
										) {
											newRobots.push( 'noindex' );
										}
									} else {
										newRobots = newRobots.filter(
											( _value ) => 'noindex' !== _value
										);
									}

									setMeta( {
										...meta,
										'wp-seo-meta-robots': newRobots,
									} );
								} }
							/>

							<ToggleControl
								__nextHasNoMarginBottom
								label="nofollow"
								checked={ robots.includes( 'nofollow' ) }
								onChange={ ( value ) => {
									let newRobots = [ ...robots ];
									if ( value ) {
										if (
											! newRobots.includes( 'nofollow' )
										) {
											newRobots.push( 'nofollow' );
										}
									} else {
										newRobots = newRobots.filter(
											( _value ) => 'nofollow' !== _value
										);
									}

									setMeta( {
										...meta,
										'wp-seo-meta-robots': newRobots,
									} );
								} }
							/>
						</VStack>
					</BaseControl>
				</VStack>
			</PluginDocumentSettingPanel>
		)
	);
};

registerPlugin( 'inc2734-wp-seo-panel', {
	render: PluginSEOPanel,
	icon: 'palmtree',
} );
