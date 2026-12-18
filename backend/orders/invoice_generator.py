import io
from decimal import Decimal
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch

def generate_invoice_pdf(order):
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    story = []
    styles = getSampleStyleSheet()

    # Custom Color Palette
    GOLD_COLOR = colors.HexColor('#996515') # Deep Gold
    DARK_NAVY = colors.HexColor('#0F172A')
    LIGHT_BG = colors.HexColor('#F8FAFC')
    BORDER_COLOR = colors.HexColor('#E2E8F0')

    # Typography styles
    brand_title_style = ParagraphStyle(
        'BrandTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=DARK_NAVY
    )

    tagline_style = ParagraphStyle(
        'Tagline',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=GOLD_COLOR
    )

    company_info_style = ParagraphStyle(
        'CompanyInfo',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#475569')
    )

    heading_style = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=DARK_NAVY
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=DARK_NAVY
    )

    # 1. Header Section: Brand on Left, Invoice Details on Right
    left_header = [
        Paragraph("AASHAPURA JEWELLERS", brand_title_style),
        Paragraph("PURITY • CRAFTSMANSHIP • TRUST SINCE 1988", tagline_style),
        Spacer(1, 4),
        Paragraph("Royal Heritage Plaza, Zaveri Bazaar, Mumbai 400002<br/>"
                  "GSTIN: <b>27AAACA1234F1Z5</b> | BIS Lic: <b>HM/916/GOLD/2026</b><br/>"
                  "Ph: +91 98765 43210 | orders@aashapurajewellers.com", company_info_style)
    ]

    right_header = [
        Paragraph(f"<b>TAX INVOICE</b>", ParagraphStyle('InvTitle', parent=heading_style, fontSize=16, leading=18, textColor=GOLD_COLOR, alignment=2)),
        Paragraph(f"<b>Invoice No:</b> INV-{order.order_number}", ParagraphStyle('InvNum', parent=body_style, alignment=2)),
        Paragraph(f"<b>Order Date:</b> {order.created_at.strftime('%d-%b-%Y %I:%M %p')}", ParagraphStyle('InvDate', parent=body_style, alignment=2)),
        Paragraph(f"<b>Payment Status:</b> <font color='{'green' if order.payment_status=='COMPLETED' else 'orange'}'><b>{order.payment_status}</b></font>", ParagraphStyle('PayStat', parent=body_style, alignment=2)),
        Paragraph(f"<b>Txn ID:</b> {order.transaction_id or 'N/A'}", ParagraphStyle('Txn', parent=body_style, alignment=2)),
    ]

    header_table = Table([[left_header, right_header]], colWidths=[3.8 * inch, 3.4 * inch])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(header_table)
    story.append(HRFlowable(width="100%", thickness=1.5, color=GOLD_COLOR, spaceBefore=4, spaceAfter=10))

    # 2. Customer & Delivery Information
    cust_data = [
        [
            Paragraph("<b>BILLED TO & DELIVERED TO:</b>", heading_style),
            Paragraph("<b>SHIPPING & LOGISTICS:</b>", heading_style)
        ],
        [
            Paragraph(f"<b>{order.customer_name}</b><br/>"
                      f"Phone: {order.customer_phone}<br/>"
                      f"Email: {order.customer_email}<br/>"
                      f"{order.house_flat}, {order.street}<br/>"
                      f"{order.city}, {order.state} - {order.pin_code}, {order.country}", body_style),
            Paragraph(f"<b>Courier:</b> {order.courier_partner}<br/>"
                      f"<b>AWB Tracking:</b> {order.tracking_number or 'Assigned upon dispatch'}<br/>"
                      f"<b>Security:</b> 100% Insured Transit Vault Delivery<br/>"
                      f"<b>Order Status:</b> {order.get_order_status_display()}", body_style)
        ]
    ]
    cust_table = Table(cust_data, colWidths=[3.8 * inch, 3.4 * inch])
    cust_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), LIGHT_BG),
        ('BOX', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(cust_table)
    story.append(Spacer(1, 14))

    # 3. Items & Gold Snapshot Table
    # Columns: Item, Purity, Wt (g), Gold Rate/g, Gold Val, Making, Wastage, Diamond, GST (3%), Total
    table_headers = [
        Paragraph("<b>Item Description</b>", body_style),
        Paragraph("<b>Purity</b>", body_style),
        Paragraph("<b>Weight</b>", body_style),
        Paragraph("<b>Rate/g</b>", body_style),
        Paragraph("<b>Making</b>", body_style),
        Paragraph("<b>Wastage</b>", body_style),
        Paragraph("<b>Diamond</b>", body_style),
        Paragraph("<b>GST (3%)</b>", body_style),
        Paragraph("<b>Total (₹)</b>", body_style),
    ]

    items_data = [table_headers]

    for item in order.items.all():
        desc = f"<b>{item.product_name}</b><br/><font color='#64748B'>SKU: {item.product_sku} | Qty: {item.quantity} | Size: {item.size}</font>"
        if item.custom_engraving:
            desc += f"<br/><font color='#D97706'>Engraving: \"{item.custom_engraving}\"</font>"

        items_data.append([
            Paragraph(desc, body_style),
            Paragraph(f"{item.gold_purity}", body_style),
            Paragraph(f"{item.gold_weight}g", body_style),
            Paragraph(f"₹{item.gold_rate_snapshot:,.0f}", body_style),
            Paragraph(f"₹{item.making_charges:,.0f}", body_style),
            Paragraph(f"₹{item.wastage_amount:,.0f}", body_style),
            Paragraph(f"₹{item.diamond_charges:,.0f}", body_style),
            Paragraph(f"₹{item.tax_amount:,.0f}", body_style),
            Paragraph(f"<b>₹{item.total_price:,.2f}</b>", body_style),
        ])

    items_table = Table(
        items_data,
        colWidths=[1.8 * inch, 0.5 * inch, 0.6 * inch, 0.7 * inch, 0.6 * inch, 0.6 * inch, 0.7 * inch, 0.65 * inch, 1.05 * inch]
    )
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#F1F5F9')),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
        ('GRID', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(items_table)
    story.append(Spacer(1, 10))

    # 4. Summary Totals Section
    totals_data = [
        [Paragraph("<b>Subtotal (Gold + Wastage + Making + Diamond):</b>", body_style), Paragraph(f"₹{order.subtotal:,.2f}", body_style)],
        [Paragraph("<b>Applicable GST (3% on Gold Jewellery):</b>", body_style), Paragraph(f"₹{order.tax_amount:,.2f}", body_style)],
        [Paragraph("<b>Coupon Discount:</b>", body_style), Paragraph(f"- ₹{order.discount_amount:,.2f}" if order.discount_amount > 0 else "₹0.00", body_style)],
        [Paragraph("<b>Insured Shipping & Packaging:</b>", body_style), Paragraph("FREE (Complimentary)", body_style)],
        [Paragraph("<font size=10><b>FINAL INVOICE AMOUNT (INR):</b></font>", body_style),
         Paragraph(f"<font size=11 color='#996515'><b>₹{order.total_amount:,.2f}</b></font>", body_style)],
    ]
    totals_table = Table(totals_data, colWidths=[5.4 * inch, 1.8 * inch])
    totals_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'RIGHT'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('LINEABOVE', (0,-1), (-1,-1), 1, GOLD_COLOR),
    ]))
    story.append(totals_table)
    story.append(Spacer(1, 14))

    # 5. Hallmark Declaration & Authorized Signature
    footer_text = (
        "<b>CERTIFICATION & DECLARATION:</b><br/>"
        "• All gold jewellery is guaranteed genuine and bears the official BIS Hallmark with HUID number.<br/>"
        "• Diamond pieces come with authenticated laboratory certification (IGI / SGL).<br/>"
        "• This is a computer-generated tax invoice verified by Aashapura Jewellers Systems."
    )
    footer_table = Table([
        [
            Paragraph(footer_text, company_info_style),
            Paragraph("<b>For AASHAPURA JEWELLERS</b><br/><br/><br/>________________________<br/><b>Authorized Signatory</b>",
                      ParagraphStyle('Sig', parent=company_info_style, alignment=1))
        ]
    ], colWidths=[5.2 * inch, 2.0 * inch])
    footer_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 0.5, BORDER_COLOR),
        ('BACKGROUND', (0,0), (-1,-1), LIGHT_BG),
        ('PADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(footer_table)

    doc.build(story)
    buffer.seek(0)
    return buffer
