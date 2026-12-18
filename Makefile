.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1773 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1773 demo

grafico:
	./bin/ara1773 grafico assets/grafico.svg

serve:
	./bin/ara1773 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1773 grafico /tmp/ara1773-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1773-grafico-check.svg
	./bin/ara1773 demo > /dev/null
	./bin/ara1773 score exemplo/game.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
