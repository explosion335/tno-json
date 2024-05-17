export const invalidJsonSyntax = [
    {
        desc: "Missing parenthesis ",
        str: "{foo"
    },
    {
        desc: "Trailing comma",
        str: "{\"foo\": 1,}"
    },
    {
        desc: "Property names must be double-quoted strings",
        str: "{'foo': 1}"
    },
    {
        desc: "Leading zero in number",
        str: "{\"foo\": 01}"
    },
    {
        desc: "Invalid use of decimal point",
        str: "{\"foo\": 1.}"
    },
    {
        desc: "Unterminated string literal",
        str: "{\"foo: 1}"
    },
    {
        desc: "Missing start of object character",
        str: "{\"foo\": }}"
    },
    {
        desc: "Missing end of object character",
        str: "{\"foo\": {}"
    },
    {
        desc: "Missing value seperator",
        str: "{\"foo\" 1}"
    },
    {
        desc: "Invalid value seperator",
        str: "{\"foo\"=1}"
    },
    {
        desc: "Missing key value seperator",
        str: "{\"foo\": 1 \"bar\": false}"
    },
    {
        desc: "Invalid key value seperator",
        str: "{\"foo\": 1; \"bar\": false}"
    }
]