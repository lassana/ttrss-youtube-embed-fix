<?php
class Youtube_Embed_Fix extends Plugin {

	function about() {
		return array(null,
			"Make embedded YouTube players work (Error 153) by letting them send a referrer",
			"local");
	}

	function init($host) {

	}

	function get_js() {
		return file_get_contents(__DIR__ . "/init.js");
	}

	function api_version() {
		return 2;
	}

}
