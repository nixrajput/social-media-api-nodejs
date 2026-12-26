FROM node:26.15.1-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e AS base
WORKDIR /usr/src/app

FROM base AS build
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# The Node image has no pnpm. This installs the version from package.json.
RUN npm install -g "$(node -p "require('./package.json').packageManager")"
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build && pnpm prune --prod

FROM base AS release
COPY --from=build /usr/src/app/node_modules node_modules
COPY --from=build /usr/src/app/dist dist
COPY --from=build /usr/src/app/package.json .

EXPOSE 4000/tcp
ENTRYPOINT [ "node", "dist/src/index.js" ]
