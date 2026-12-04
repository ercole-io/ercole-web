# ercole-web

## Project setup

The project requires Node.js 16.20.2 and Yarn 1.22.22.

```bash
nvm install
nvm use
corepack enable
yarn install
```

If dependencies were previously installed with a different Node.js version, remove
them before reinstalling:

```bash
rm -rf node_modules
yarn install --frozen-lockfile
```

### Compiles and hot-reloads for development
```
yarn serve
```

### Compiles and minifies for production
```
yarn build
```

### Run your unit tests
```
yarn test:unit
```

### Lints and fixes files
```
yarn lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
