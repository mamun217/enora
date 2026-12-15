const fs = require('fs');
const path = require('path');
const Mustache = require('mustache');

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PAGES = path.join(ROOT, 'pages');
const DATA = path.join(ROOT, 'data');
const TEMPLATES = path.join(ROOT, 'templates');

/* ------------------ */
/* helpers */
/* ------------------ */

function read(file) {
    return fs.readFileSync(
        file,
        'utf8'
    );
}

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function removeDir(dir) {
    if (fs.existsSync(dir)) {
        fs.rmSync(
            dir,
            {
                recursive: true,
                force: true
            }
        );
    }
}

function copyDir(source, destination) {

    if (!fs.existsSync(source)) {
        return;
    }

    ensureDir(destination);

    const entries =
        fs.readdirSync(
            source,
            {
                withFileTypes: true
            }
        );

    entries.forEach(entry => {

        const src =
            path.join(
                source,
                entry.name
            );

        const dest =
            path.join(
                destination,
                entry.name
            );

        if (entry.isDirectory()) {

            copyDir(
                src,
                dest
            );

        } else {

            fs.copyFileSync(
                src,
                dest
            );

        }

    });

}

/* ------------------ */
/* build folder */
/* ------------------ */

removeDir(DIST);
ensureDir(DIST);

/* ------------------ */
/* shared data */
/* ------------------ */

const siteData = JSON.parse(
    read(path.join(DATA, 'site.json'))
);

/* ------------------ */
/* layout */
/* ------------------ */

const layout = read(
    path.join(TEMPLATES, 'layout.mustache')
);

/* ------------------ */
/* partials */
/* ------------------ */

const partials = {
    header:
        read(
            path.join(
                TEMPLATES,
                'header.mustache'
            )
        ),
    footer:
        read(
            path.join(
                TEMPLATES,
                'footer.mustache'
            )
        )
};

/* ------------------ */
/* pages */
/* ------------------ */

const pages = [
    'index',
    'terms',
    'privacy'
];

/* ------------------ */
/* copy assets */
/* ------------------ */

copyDir(
    path.join(ROOT, 'css'),
    path.join(DIST, 'css')
);

copyDir(
    path.join(ROOT, 'js'),
    path.join(DIST, 'js')
);

copyDir(
    path.join(ROOT, 'img'),
    path.join(DIST, 'img')
);

console.log(
    'Copied assets.'
);

/* ------------------ */
/* build */
/* ------------------ */

pages.forEach(page => {

    const contentTemplate = read(
        path.join(PAGES, `${page}.mustache`)
    );

    const pageData = JSON.parse(
        read(path.join(DATA, `${page}.json`))
    );

    const content = Mustache.render(
        contentTemplate,
        {
            ...siteData,
            ...pageData
        }
    );

    const outputHtml = Mustache.render(
        layout,
        {
            ...siteData,
            ...pageData,
            pageContent: content
        },
        partials
    );

    fs.writeFileSync(
        path.join(DIST, `${page}.html`),
        outputHtml,
        'utf8'
    );

    console.log(
        'Built:', `${page}.html`
    );

});

console.log(
    '\nBuild completed.'
);