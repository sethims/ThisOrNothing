# Step 1: Base image
FROM cypress/included:14.5.0

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package.json and package-lock.json
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy all project files
COPY . .

# Step 6: Run tests (ye override ho sakta hai)
CMD ["npx", "cypress", "run"]
