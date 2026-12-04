// Deck PDF -> one 1920x1080 PNG per page (public/deck/sNN.png) and the text-line boxes of every page (src/deck/lines.json,
// slide px), which plan.ts cues use through lineRect(page, "snippet"). macOS only (PDFKit).
//   swift scripts/pdf-prepare.swift "path/to/deck.pdf"
import Foundation
import PDFKit
import AppKit

let args = CommandLine.arguments
guard args.count > 1, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else { print("usage: swift scripts/pdf-prepare.swift deck.pdf"); exit(1) }
let root = FileManager.default.currentDirectoryPath
try? FileManager.default.createDirectory(atPath: root + "/public/deck", withIntermediateDirectories: true)
let W: CGFloat = 1920, H: CGFloat = 1080
var all: [String: [[String: Any]]] = [:]
for i in 0..<doc.pageCount {
    guard let page = doc.page(at: i) else { continue }
    let box = page.bounds(for: .mediaBox)
    let sx = W / box.width, sy = H / box.height
    let img = NSImage(size: NSSize(width: W, height: H))
    img.lockFocus()
    NSColor.white.setFill(); NSRect(x: 0, y: 0, width: W, height: H).fill()
    let ctx = NSGraphicsContext.current!.cgContext
    ctx.saveGState(); ctx.scaleBy(x: sx, y: sy); page.draw(with: .mediaBox, to: ctx); ctx.restoreGState()
    img.unlockFocus()
    let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
    try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: String(format: "%@/public/deck/s%02d.png", root, i + 1)))
    var lines: [[String: Any]] = []
    if let sel = page.selection(for: box) {
        for l in sel.selectionsByLine() {
            let t = (l.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            if t.isEmpty { continue }
            let r = l.bounds(for: page)
            lines.append(["t": t, "x": Int(r.minX * sx), "y": Int((box.height - r.maxY) * sy), "w": Int(r.width * sx), "h": Int(r.height * sy)])
        }
    }
    all[String(i + 1)] = lines
    print("page", i + 1, lines.count, "lines")
}
let data = try! JSONSerialization.data(withJSONObject: all, options: [.prettyPrinted, .sortedKeys])
try? FileManager.default.createDirectory(atPath: root + "/src/deck", withIntermediateDirectories: true)
try! data.write(to: URL(fileURLWithPath: root + "/src/deck/lines.json"))
print("done:", doc.pageCount, "pages")
