/* raons-functions · ordenar arrastrando o con las flechas del teclado en la nansa (A48, A56, A71). */
(function ($) {
	'use strict';
	var cfg = window.raonsOrdre;
	var $llista = $('#the-list');
	if (!cfg || !$llista.length) { return; }

	var $avis = $('<span class="raons-ordre-desat" role="status" aria-live="polite"></span>');
	$('.wp-header-end').first().before($avis);

	function ids() {
		return $llista.children('tr').map(function () {
			var m = (this.id || '').match(/^(?:post|tag)-(\d+)$/);
			return m ? m[1] : null;
		}).get();
	}

	function desa() {
		$avis.removeClass('raons-ordre-error').text('');
		$.post(cfg.ajax, { action: cfg.accio, nonce: cfg.nonce, objecte: cfg.objecte, ids: ids() })
			.done(function (r) {
				if (r && r.success) { $avis.text(cfg.desat); } else { error(); }
			})
			.fail(error);
	}

	function error() {
		$avis.addClass('raons-ordre-error').text(cfg.error);
	}

	$llista.sortable({
		items: '> tr',
		handle: '.raons-asa',
		axis: 'y',
		placeholder: 'raons-placeholder',
		helper: function (e, tr) {
			var $orig = tr.children();
			var $h = tr.clone();
			$h.children().each(function (i) { $(this).width($orig.eq(i).width()); });
			return $h;
		},
		update: desa
	});

	$llista.on('keydown', '.raons-asa', function (e) {
		if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') { return; }
		e.preventDefault();
		var $tr = $(this).closest('tr');
		var $altra = e.key === 'ArrowUp' ? $tr.prev('tr') : $tr.next('tr');
		if (!$altra.length) { return; }
		if (e.key === 'ArrowUp') { $tr.insertBefore($altra); } else { $tr.insertAfter($altra); }
		$tr.find('.raons-asa').trigger('focus');
		desa();
	});
}(jQuery));
