.PHONY: dev prod logs-dev logs-prod stop

dev:
	docker-compose up -d frontend-dev

prod:
	docker-compose up -d frontend-prod

logs-dev:
	docker-compose logs -f frontend-dev

logs-prod:
	docker-compose logs -f frontend-prod

stop:
	docker-compose down
