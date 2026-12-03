( () => {
	const description = document.getElementById( 'wp-seo-meta-description' );
	const counter = document.getElementById(
		'wp-seo-meta-description-counter'
	);

	if ( ! description || ! counter ) {
		return;
	}

	const count = () => {
		counter.textContent = Array.from( description.value ).length;
	};

	count();
	description.addEventListener( 'input', count );
} )();
