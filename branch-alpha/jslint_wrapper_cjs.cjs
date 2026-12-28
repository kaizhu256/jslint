// The Unlicense
//
// This is free and unencumbered software released into the public domain.
//
// Anyone is free to copy, modify, publish, use, compile, sell, or
// distribute this software, either in source code form or as a compiled
// binary, for any purpose, commercial or non-commercial, and by any
// means.
//
// In jurisdictions that recognize copyright laws, the author or authors
// of this software dedicate any and all copyright interest in the
// software to the public domain. We make this dedication for the benefit
// of the public at large and to the detriment of our heirs and
// successors. We intend this dedication to be an overt act of
// relinquishment in perpetuity of all present and future rights to this
// software under copyright law.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
// EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
// IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
// ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
// OTHER DEALINGS IN THE SOFTWARE.


/*jslint beta, node*/
/*property
    _compile, default, exports, features, readFileSync, replace, require_module
*/

if (process.features.require_module) {
    module.exports = require("./jslint.mjs").default;
} else {

// PR-xxx - Node older than v20.19 or v22.12 cannot require() jslint.mjs.
// Compile it as commonjs, with line 1 commented out, for '#!' must be first.
// Remove this branch, not this file, when node v22 is end-of-life.

    module._compile(
        "\"use strict\"; //" +
        require("fs").readFileSync(__dirname + "/jslint.mjs", "utf8").replace(
            "\nexport default ",
            "\nmodule.exports = "
        ).replace(
            "= import.meta.url;",
            "= require(\"url\").pathToFileURL(__filename).href;"
        ),
        __dirname + "/jslint.mjs"
    );
}
