var fs = require('fs');
function fileToString (file) {
	return fs.existsSync(file) ? fs.readFileSync(file).toString() : '';
}
function overwriteFile (file, data) {
	if (fs.existsSync(file)) {
		fs.unlinkSync(file);
	}
	fs.writeFileSync(file, data);
}
function prependFile (file, data) {
	overwriteFile(file, data + fileToString(file));
}
function appendFile (file, data) {
	overwriteFile(file, fileToString(file) + data);
}
function pushLink (link) {
	prependFile('links.txt', '![dependencies](' + link + ')\r\n');
}
function createFile (file) {
	overwriteFile(file, '');
}
module.exports = function (link) {
	var file = 'dependencies.md';
	if (link) {
		pushLink(link);
	}
	createFile(file);
	appendFile(file, fileToString('dependencyHeader.txt'));
	appendFile(file, fileToString('links.txt'));
};
