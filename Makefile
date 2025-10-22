### Docker ###
docker-start-dep:
	docker-compose --profile dependency up -d --force-recreate
docker-stop:
	docker-compose down --remove-orphans

### NextJS ###
next-db-init:
	npx prisma validate && npx prisma generate && npx prisma db push && npx prisma db seed
next-run-dev:
	npm run dev
