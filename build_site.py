#!/usr/bin/env python3
"""오행책방 사이트 생성: template + 사주 계산 + 상품 데이터 → index.html"""
calc = open("calc.js", encoding="utf-8").read()
products = open("products.js", encoding="utf-8").read()
tpl = open("template.html", encoding="utf-8").read()
out = tpl.replace("/*__PRODUCTS__*/", products).replace("/*__CALC__*/", calc).replace("/*__TAROT__*/", open("tarot.js", encoding="utf-8").read()).replace("/*__FUN__*/", open("fun.js", encoding="utf-8").read())
open("index.html", "w", encoding="utf-8").write(out)
print("ok", len(out))
