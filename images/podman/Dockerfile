FROM quay.io/containers/podman:v6.2.1@sha256:4fb515f869f62ee713cc53374a5772456e2bb5052eab7ede060ddd9e6887e0b7
ARG NODE_VERSION
RUN dnf -y update && \
	dnf -y install \
	bash \
	bzip2 \
	sh \
	curl \
	git \
	gnupg \
	gzip \
	make \
	tar \
	unzip \
	zip \
	libatomic \
	&& dnf clean all && \
	rm -rf /var/cache /var/log/dnf* /var/log/yum.*

RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.5/install.sh | bash

ENV NVM_DIR=/root/.nvm

RUN source $NVM_DIR/nvm.sh && \
	nvm install $NODE_VERSION && \
	nvm alias default $NODE_VERSION && \
	npm uninstall -g yarn pnpm && \
	npm install -g corepack@latest && \
	corepack enable && \
	corepack install -g pnpm && \
	corepack install -g yarn@1 && \
	ln -sf $NVM_DIR/versions/node/$(nvm version default)/bin/* /usr/local/bin/
