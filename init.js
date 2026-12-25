/* global require, PluginHost */

// tt-rss pages declare <meta name="referrer" content="no-referrer">, so an embedded YouTube player
// gets no Referer and refuses to play: "Video player configuration error", Error 153.
// Give each YouTube iframe its own referrer policy, then load it again so the policy takes effect.

require(['dojo/_base/kernel', 'dojo/ready'], function (dojo, ready) {
	const HOSTS = ['youtube.com', 'www.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'];
	const POLICY = 'strict-origin-when-cross-origin';
	const ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';

	function fix(root) {
		if (!root || !root.querySelectorAll) return;

		[...root.querySelectorAll('iframe[src]')].forEach((iframe) => {
			if (iframe.getAttribute('referrerpolicy') == POLICY) return; // already done

			let url;

			try {
				url = new URL(iframe.src);
			} catch (e) {
				return;
			}

			if (!HOSTS.includes(url.hostname)) return;

			url.searchParams.delete('origin');

			iframe.setAttribute('referrerpolicy', POLICY);
			iframe.setAttribute('allow', ALLOW);
			iframe.src = url.toString(); // assigning src reloads the player
		});
	}

	ready(function () {
		// three-pane view: the article pane
		PluginHost.register(PluginHost.HOOK_ARTICLE_RENDERED, function (node) {
			fix(node);
			return true;
		});

		// combined view: one headline row, when its content is unpacked
		PluginHost.register(PluginHost.HOOK_ARTICLE_RENDERED_CDM, function (row) {
			fix(row);
			return true;
		});
	});
});
