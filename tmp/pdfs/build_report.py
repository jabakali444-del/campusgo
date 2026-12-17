from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle, PageBreak, KeepTogether

root=Path.cwd()
source=root/'docs/CampusGo_Project_Report.md'
out=root/'output/pdf/CampusGo_Project_Report.pdf'
pdfmetrics.registerFont(TTFont('Arial',r'C:\Windows\Fonts\arial.ttf'))
pdfmetrics.registerFont(TTFont('Arial-Bold',r'C:\Windows\Fonts\arialbd.ttf'))
NAVY=colors.HexColor('#17345C'); BLUE=colors.HexColor('#315DB4'); MUTED=colors.HexColor('#5D6B80'); PALE=colors.HexColor('#EEF3FA')
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='BodyA',parent=styles['BodyText'],fontName='Arial',fontSize=9.3,leading=13.4,textColor=colors.HexColor('#24364B'),spaceAfter=6))
styles.add(ParagraphStyle(name='TitleA',parent=styles['Title'],fontName='Arial-Bold',fontSize=23,leading=28,textColor=NAVY,alignment=TA_CENTER,spaceAfter=12))
styles.add(ParagraphStyle(name='H1A',parent=styles['Heading1'],fontName='Arial-Bold',fontSize=16,leading=20,textColor=NAVY,spaceBefore=12,spaceAfter=7,keepWithNext=True))
styles.add(ParagraphStyle(name='H2A',parent=styles['Heading2'],fontName='Arial-Bold',fontSize=12,leading=15,textColor=BLUE,spaceBefore=9,spaceAfter=5,keepWithNext=True))
styles.add(ParagraphStyle(name='CellA',fontName='Arial',fontSize=7.4,leading=9.5,textColor=colors.HexColor('#24364B')))
styles.add(ParagraphStyle(name='CaptionA',fontName='Arial',fontSize=8,leading=10,textColor=MUTED,alignment=TA_CENTER,spaceBefore=4,spaceAfter=10))

def inline(s):
    s=escape(s)
    import re
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
    s=re.sub(r'`([^`]+)`',r'<font name="Arial-Bold">\1</font>',s)
    s=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',r'\1',s)
    return s

def cells(line): return [x.strip() for x in line.strip().strip('|').split('|')]
lines=source.read_text(encoding='utf-8').splitlines()
story=[]; i=0
while i<len(lines):
    line=lines[i].strip()
    if not line: i+=1; continue
    if line.startswith('|'):
        rows=[]
        while i<len(lines) and lines[i].strip().startswith('|'):
            row=cells(lines[i]); i+=1
            if row and all(set(c)<=set('-: ') for c in row): continue
            rows.append(row)
        if not rows: continue
        n=max(map(len,rows)); data=[]
        for row in rows:
            row=row+['']*(n-len(row)); data.append([Paragraph(inline(c),styles['CellA']) for c in row])
        widths=[6.95*inch/n]*n
        t=Table(data,colWidths=widths,repeatRows=1,hAlign='LEFT')
        t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),NAVY),('TEXTCOLOR',(0,0),(-1,0),colors.white),('FONTNAME',(0,0),(-1,0),'Arial-Bold'),('BACKGROUND',(0,1),(-1,-1),colors.white),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,PALE]),('GRID',(0,0),(-1,-1),0.35,colors.HexColor('#D3DDEC')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
        story += [Spacer(1,4),t,Spacer(1,8)]; continue
    if line.startswith('# '): story.append(Paragraph(inline(line[2:]),styles['TitleA'])); i+=1; continue
    if line.startswith('## '): story.append(Paragraph(inline(line[3:]),styles['H1A'])); i+=1; continue
    if line.startswith('### '): story.append(Paragraph(inline(line[4:]),styles['H2A'])); i+=1; continue
    if line.startswith('!['):
        alt=line[2:line.find(']')]; rel=line[line.find('(')+1:line.rfind(')')]
        imgpath=(source.parent/rel).resolve()
        img=Image(str(imgpath)); maxw=6.35*inch; maxh=7.2*inch
        scale=min(maxw/img.imageWidth,maxh/img.imageHeight)
        img.drawWidth=img.imageWidth*scale; img.drawHeight=img.imageHeight*scale
        story += [img,Paragraph(inline(alt),styles['CaptionA'])]; i+=1; continue
    if line.startswith('- '):
        story.append(Paragraph('&bull;&nbsp;&nbsp;'+inline(line[2:]),styles['BodyA'])); i+=1; continue
    if line.startswith('---'):
        i+=1; continue
    # combine wrapped markdown paragraph lines
    para=[line]; i+=1
    while i<len(lines) and lines[i].strip() and not lines[i].lstrip().startswith(('#','|','- ','![')):
        para.append(lines[i].strip()); i+=1
    story.append(Paragraph(inline(' '.join(para)),styles['BodyA']))

def footer(canvas,doc):
    canvas.saveState(); w,h=letter
    canvas.setStrokeColor(colors.HexColor('#D6E0EF')); canvas.setLineWidth(.5); canvas.line(.8*inch,.58*inch,w-.8*inch,.58*inch)
    canvas.setFont('Arial',8); canvas.setFillColor(MUTED); canvas.drawString(.8*inch,.38*inch,'CampusGo Mobile Application Project Report'); canvas.drawRightString(w-.8*inch,.38*inch,str(doc.page)); canvas.restoreState()
doc=SimpleDocTemplate(str(out),pagesize=letter,rightMargin=.8*inch,leftMargin=.8*inch,topMargin=.68*inch,bottomMargin=.78*inch,title='CampusGo Mobile Application Project Report',author='CampusGo Project Team')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
