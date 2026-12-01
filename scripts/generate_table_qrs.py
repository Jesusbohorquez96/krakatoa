#!/usr/bin/env python3
"""Genera los QR codificados para las mesas de Krakatoa Parrilla."""

from base64 import urlsafe_b64encode
from pathlib import Path

from reportlab.graphics import renderPDF
from reportlab.graphics.barcode import qr
from reportlab.graphics.shapes import Drawing
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "krakatoa-qr-mesas-01-a-20.pdf"
BASE_URL = "https://krakatoa.rest"

BLACK = HexColor("#0d0d0c")
ORANGE = HexColor("#ff682e")
MUTED = HexColor("#706963")
LINE = HexColor("#ded4c8")


def table_url(table_number: int) -> str:
    raw_token = f"krakatoa:mesa:{table_number}".encode("ascii")
    encoded_token = urlsafe_b64encode(raw_token).decode("ascii").rstrip("=")
    return f"{BASE_URL}/?m={encoded_token}"


def draw_qr(pdf: canvas.Canvas, value: str, x: float, y: float, size: float) -> None:
    widget = qr.QrCodeWidget(value)
    min_x, min_y, max_x, max_y = widget.getBounds()
    width = max_x - min_x
    height = max_y - min_y
    drawing = Drawing(size, size, transform=[size / width, 0, 0, size / height, 0, 0])
    drawing.add(widget)
    renderPDF.draw(drawing, pdf, x, y)


def draw_header(pdf: canvas.Canvas, page_number: int) -> None:
    page_width, page_height = letter
    pdf.setFillColor(BLACK)
    pdf.rect(0, page_height - 82, page_width, 82, fill=1, stroke=0)
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 22)
    pdf.drawString(52, page_height - 40, "KRAKATOA PARRILLA")
    pdf.setFillColor(ORANGE)
    pdf.setFont("Helvetica", 10)
    pdf.drawString(52, page_height - 57, "CODIGOS QR PARA PEDIDOS EN MESA")

    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.6)
    pdf.line(34, 26, page_width - 34, 26)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 8)
    pdf.drawString(34, 14, "krakatoa.rest")
    footer = f"Mesas - pagina {page_number} de 5"
    pdf.drawRightString(page_width - 34, 14, footer)


def draw_card(pdf: canvas.Canvas, table_number: int, x: float, y: float, width: float, height: float) -> None:
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.8)
    pdf.roundRect(x, y, width, height, 12, fill=0, stroke=1)

    label = f"MESA {table_number:02d}"
    label_width = 90
    label_height = 24
    label_x = x + (width - label_width) / 2
    label_y = y + height - 38
    pdf.setFillColor(ORANGE)
    pdf.roundRect(label_x, label_y, label_width, label_height, 12, fill=1, stroke=0)
    pdf.setFillColor(BLACK)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawCentredString(x + width / 2, label_y + 8, label)

    pdf.setFillColor(BLACK)
    pdf.setFont("Helvetica", 12)
    pdf.drawCentredString(x + width / 2, y + height - 58, "Escanea para pedir")
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 8.5)
    pdf.drawCentredString(x + width / 2, y + height - 73, "Tu pedido llegara a esta mesa.")

    qr_size = 116
    draw_qr(pdf, table_url(table_number), x + (width - qr_size) / 2, y + 58, qr_size)

    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 7.5)
    pdf.drawCentredString(x + width / 2, y + 42, "Sesion de mesa por 2 h 30 min")
    pdf.drawCentredString(x + width / 2, y + 30, "El enlace se limpia automaticamente al abrirlo.")


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=letter)
    pdf.setTitle("Krakatoa Parrilla - QR para mesas 01 a 20")
    pdf.setSubject("Codigos QR codificados para pedidos en mesa")
    pdf.setAuthor("Krakatoa Parrilla")
    pdf.setCreator("Krakatoa Parrilla")

    page_width, page_height = letter
    margin = 34
    gap = 14
    card_width = (page_width - (margin * 2) - gap) / 2
    card_height = 272
    row_gap = 14

    for page_index, first_table in enumerate(range(1, 21, 4), start=1):
        draw_header(pdf, page_index)
        top_y = page_height - 100 - card_height
        positions = [
            (margin, top_y),
            (margin + card_width + gap, top_y),
            (margin, top_y - card_height - row_gap),
            (margin + card_width + gap, top_y - card_height - row_gap),
        ]
        for offset, (x, y) in enumerate(positions):
            draw_card(pdf, first_table + offset, x, y, card_width, card_height)
        pdf.showPage()

    pdf.save()


if __name__ == "__main__":
    main()
