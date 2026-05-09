var win;

function new_form() {
    var x = (window.outerWidth - 350) / 2 + window.screenX;
    var y = (window.outerHeight - 270) / 2 + window.screenY;
    win = window.open('', 'w1', 'height=270, width=350, left=' + x + ', top=' + y);
    win.document.write('<html><head><title>Новое окно</title><meta name="author" content="Золотарев"></head>');
    win.document.write('<body bgcolor="#F0F0F0">');
    win.document.write('<h2 align="center">Новое окно</h2>');
    win.document.write('<p align="center">JavaScript - это круто!</p>');
    win.document.write('<p align="center"><a href="http://dstu.education" target="_blank">ДонГТУ</a></p>');
    win.document.write('<p align="center"><input type="button" value="Закрыть" onclick="opener.exit(opener.win);"></p>');
    win.document.write('</body></html>');
}

function exit(param) {
    if (param) {
        param.alert('Внимание! Окно будет закрыто!');
        param.close();
    }
}