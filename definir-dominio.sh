#!/bin/sh
# Uso: ./definir-dominio.sh https://www.dominiodabetel.com.br
# Troca o endereço provisório pelo domínio real do site (canonical, og:url e imagens de compartilhamento).
[ -z "$1" ] && { echo "Informe o domínio. Ex.: ./definir-dominio.sh https://www.exemplo.com.br"; exit 1; }
D="${1%/}"
cd "$(dirname "$0")"
for f in *.html; do sed -i "s|https://SEU-DOMINIO.com.br|$D|g" "$f"; done
echo "Domínio definido: $D"
