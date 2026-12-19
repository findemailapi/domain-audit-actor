FROM apify/actor-node:22
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY main.js audit.js ./
CMD ["node","main.js"]
