/* raons-functions · visor de la documentación (doc/*.md): Markdown, menú, buscador y «Copiar el prompt». Adaptado de L'apòstrof (doc-viewer.php). */
(function () {
	var DATA = JSON.parse(document.getElementById('raons-doc-data').textContent);
	var root = document.getElementById('raons-doc');
	var main = document.getElementById('raons-doc-main');
	var menu = document.getElementById('raons-doc-menu');
	var q = document.getElementById('raons-doc-q');
	var current = '';

	function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
	function plain(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
	function slug(s) { return plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

	function inline(t) {
		var codes = [];
		t = t.replace(/`([^`]+)`/g, function (m, c) { codes.push('<code>' + esc(c) + '</code>'); return '\u0001' + (codes.length - 1) + '\u0001'; });
		t = esc(t);
		t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, href) {
			href = href.replace(/&amp;/g, '&');
			if (/^https?:/.test(href)) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + label + '</a>'; }
			return '<a href="#" data-go="' + esc(href) + '">' + label + '</a>';
		});
		t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
		t = t.replace(/(^|[^\w*])\*([^*\s][^*]*)\*(?![\w*])/g, '$1<em>$2</em>');
		return t.replace(/\u0001(\d+)\u0001/g, function (m, i) { return codes[+i]; });
	}

	function cells(line) {
		line = line.trim().replace(/^\||\|$/g, '');
		return line.split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
	}

	function render(md) {
		var L = md.split(/\r\n|\n|\r/), out = '', i = 0, n = L.length, m;
		while (i < n) {
			var line = L[i];
			if (/^```/.test(line)) {
				var code = []; i++;
				while (i < n && !/^```/.test(L[i])) { code.push(L[i]); i++; }
				i++;
				out += '<pre><code>' + esc(code.join('\n')) + '</code></pre>';
			} else if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
				out += '<h' + m[1].length + ' id="' + slug(m[2].replace(/`/g, '')) + '">' + inline(m[2]) + '</h' + m[1].length + '>'; i++;
			} else if (/^\s*---+\s*$/.test(line)) {
				out += '<hr>'; i++;
			} else if (/^\s*\|/.test(line) && i + 1 < n && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
				var head = cells(line); i += 2;
				out += '<table><thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
				while (i < n && /^\s*\|/.test(L[i])) { out += '<tr>' + cells(L[i]).map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; i++; }
				out += '</tbody></table>';
			} else if (/^>/.test(line)) {
				var quote = [];
				while (i < n && /^>/.test(L[i])) { quote.push(L[i].replace(/^>\s?/, '')); i++; }
				out += '<blockquote>' + render(quote.join('\n')) + '</blockquote>';
			} else if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
				var ord = /^\s*\d+\./.test(line), items = [];
				while (i < n && /^\s*([-*]|\d+\.)\s+/.test(L[i])) {
					var item = L[i].replace(/^\s*([-*]|\d+\.)\s+/, ''); i++;
					while (i < n && L[i].trim() !== '' && /^\s{2,}\S/.test(L[i]) && !/^\s*([-*]|\d+\.)\s+/.test(L[i])) { item += ' ' + L[i].trim(); i++; }
					items.push('<li>' + inline(item) + '</li>');
				}
				out += (ord ? '<ol>' : '<ul>') + items.join('') + (ord ? '</ol>' : '</ul>');
			} else if (line.trim() === '') {
				i++;
			} else {
				var para = [];
				while (i < n && L[i].trim() !== '' && !/^(#{1,4}\s|```|>|\s*\||\s*([-*]|\d+\.)\s+)/.test(L[i])) { para.push(L[i]); i++; }
				if (!para.length) { para.push(L[i]); i++; }
				out += '<p>' + inline(para.join(' ')) + '</p>';
			}
		}
		return out;
	}

	function highlight(el, term) {
		if (!term) { return; }
		var t = plain(term), walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], node;
		while ((node = walker.nextNode())) { if (node.parentNode.closest('pre,script') === null && plain(node.nodeValue).indexOf(t) > -1) { nodes.push(node); } }
		nodes.forEach(function (nd) {
			var txt = nd.nodeValue, low = plain(txt), frag = document.createDocumentFragment(), pos = 0, at;
			if (low.length !== txt.length) { return; }
			while ((at = low.indexOf(t, pos)) > -1) {
				frag.appendChild(document.createTextNode(txt.slice(pos, at)));
				var mk = document.createElement('mark'); mk.textContent = txt.slice(at, at + t.length); frag.appendChild(mk);
				pos = at + t.length;
			}
			frag.appendChild(document.createTextNode(txt.slice(pos)));
			nd.parentNode.replaceChild(frag, nd);
		});
	}

	function find(id) {
		var i; for (i = 0; i < DATA.docs.length; i++) { if (DATA.docs[i].id === id) { return { kind: 'doc', item: DATA.docs[i] }; } }
		return null;
	}

	function open(id, anchor, term) {
		var f = find(id);
		if (!f) { return; }
		current = id;
		{
			var html = '';
			if (id === DATA.prompt) { html += '<p class="raons-copy"><button type="button" class="button button-primary" id="raons-copy">Copia el prompt</button> <span id="raons-copied"></span></p>'; }
			main.innerHTML = html + render(f.item.text);
			highlight(main, term);
			var target = anchor ? document.getElementById(anchor) : null;
			var firstMark = main.querySelector('mark');
			if (target) { target.scrollIntoView(); } else if (firstMark) { firstMark.scrollIntoView({ block: 'center' }); } else { window.scrollTo(0, 0); }
		}
		Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) { a.classList.toggle('on', a.getAttribute('data-id') === id); });
		try { history.replaceState(null, '', '#' + id + (anchor ? '::' + anchor : '')); } catch (e) {}
	}

	function buildMenu() {
		var h = '<h2>Documents</h2>';
		DATA.docs.forEach(function (d) { h += '<a href="#" data-id="' + esc(d.id) + '">' + esc(d.title) + '</a>'; });
		menu.innerHTML = h;
	}

	function search(term) {
		var t = plain(term.trim());
		if (t.length < 2) { return false; }
		var html = '', total = 0;
		DATA.docs.forEach(function (d) {
			var lines = d.text.split('\n'), hits = [], heading = '';
			lines.forEach(function (ln) {
				var hm = ln.match(/^#{1,4}\s+(.*)$/); if (hm) { heading = slug(hm[1].replace(/`/g, '')); }
				if (plain(ln).indexOf(t) > -1 && !/^\s*\|?\s*:?-{2,}/.test(ln)) { hits.push({ ln: ln, a: heading }); }
			});
			if (!hits.length) { return; }
			total += hits.length;
			html += '<div class="raons-res"><a data-id="' + esc(d.id) + '" data-a="' + esc(hits[0].a) + '">' + esc(d.title) + ' (' + hits.length + ')</a>';
			hits.slice(0, 3).forEach(function (h) { html += '<p>' + esc(h.ln.replace(/[`*|#>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160)) + '</p>'; });
			html += '</div>';
		});
		current = '';
		main.innerHTML = '<h1>Resultats per a «' + esc(term.trim()) + '»</h1>' + (total ? html : '<p>Cap resultat.</p>');
		main.setAttribute('data-term', term.trim());
		return true;
	}

	menu.addEventListener('click', function (e) {
		var a = e.target.closest('a[data-id]'); if (!a) { return; }
		e.preventDefault(); q.value = ''; open(a.getAttribute('data-id'));
	});
	main.addEventListener('click', function (e) {
		var r = e.target.closest('a[data-id]');
		if (r) { e.preventDefault(); open(r.getAttribute('data-id'), r.getAttribute('data-a'), main.getAttribute('data-term') || ''); return; }
		var g = e.target.closest('a[data-go]');
		if (g) {
			e.preventDefault();
			var parts = g.getAttribute('data-go').split('#');
			if (parts[0] && find(parts[0])) { open(parts[0], parts[1]); } else if (!parts[0] && parts[1]) { var el = document.getElementById(parts[1]); if (el) { el.scrollIntoView(); } }
			return;
		}
		if (e.target.id === 'raons-copy') {
			var f = find(current), txt = f.item.text, a = txt.indexOf('\n---\n'), b = txt.lastIndexOf('\n---');
			var body = a > -1 && b > a ? txt.slice(a + 5, b).trim() : txt;
			var done = function () { document.getElementById('raons-copied').textContent = 'Copiat.'; };
			if (navigator.clipboard) { navigator.clipboard.writeText(body).then(done); } else { var ta = document.createElement('textarea'); ta.value = body; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done(); }
		}
	});
	q.addEventListener('input', function () {
		if (!search(q.value) && current === '') { open(DATA.docs.length ? DATA.docs[0].id : ''); }
	});

	buildMenu();
	var start = (location.hash || '').slice(1).split('::');
	open(find(start[0]) ? start[0] : (DATA.docs.length ? DATA.docs[0].id : ''), start[1] || '');
})();
