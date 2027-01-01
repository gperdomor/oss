FROM quay.io/containers/podman:v6.2.1@sha256:e4563e7fa85a332c90fdaba298b50c7b73cb5e839622381d06ab9880c61637fa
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
