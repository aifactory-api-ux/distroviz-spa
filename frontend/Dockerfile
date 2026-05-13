FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
EXPOSE 5173
ENV VITE_API_URL=http://localhost:23001
ENV VITE_WS_URL=ws://localhost:23001
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
