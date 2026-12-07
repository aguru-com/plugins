# Pdfcrowd

Convert web pages and HTML to PDF with advanced formatting options

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-pdfcrowd'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `BASIC_AUTH`: Pdfcrowd Credentials

> Your Pdfcrowd API credentials. Get them at https://pdfcrowd.com/user/account/

## Actions

### `url_to_pdf`

**Convert URL to PDF.** Render a publicly accessible web page URL into a PDF file via the Pdfcrowd API, returning the generated document. Choose this when the source is a live URL rather than raw HTML markup (use Convert HTML to PDF for an HTML string). Supports extensive layout, header/footer, watermark, and security options. Not idempotent: each call performs a fresh conversion that produces a new file and consumes account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | URL. The URL of the web page to convert. Must be publicly accessible. |
| `outputFilename` | string | no | `"document.pdf"` | Output Filename. The filename for the generated PDF. |
| `page_size` | string | no | `"A4"` | Page Size. Set the output page size using standard formats (A4, Letter, A3, etc.). Use A4 for international documents, Letter for US-based content, or larger sizes like A3 for posters and presentations. One of `"A0"`, `"A1"`, `"A2"`, `"A3"`, `"A4"`, `"A5"`, `"A6"`, `"Letter"`. |
| `page_width` | string | no |  | Page Width. Set custom page dimensions when standard sizes don't fit your needs. Useful for banners, receipts, custom forms, or when matching specific printing equipment. The safe maximum is 200in - larger sizes may fail to open in some PDF viewers. For standard sizes like A4 or Letter, use the predefined page… |
| `page_height` | string | no |  | Page Height. Set custom page height for specific formats like receipts, banners, or legal documents. Set to "-1" for a single-page PDF that expands to fit all content vertically - ideal for web pages, infographics, or documents where page breaks are undesirable. The safe maximum is 200in otherwise some viewers … |
| `orientation` | string | no | `"portrait"` | Orientation. Set the output page orientation to portrait or landscape. Use landscape for wide content like spreadsheets, charts, or dashboards. Use portrait for standard documents and text-heavy content. One of `"landscape"`, `"portrait"`. |
| `margin_top` | string | no |  | Margin Top. Control white space at the top of the page. Increase for header space, formal documents, or annotation room (e.g., 1in or more). Decrease to maximize content area or fit more content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affe… |
| `margin_right` | string | no |  | Margin Right. Control white space on the right edge of the page. Increase for binding/hole-punch clearance or note-taking space (e.g., 1in or more). Decrease to fit wider content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where content … |
| `margin_bottom` | string | no |  | Margin Bottom. Control white space at the bottom of the page. Increase for footer space, page numbers, or formal documents (e.g., 1in or more). Decrease to fit more content per page (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where conten… |
| `margin_left` | string | no |  | Margin Left. Control white space on the left edge of the page. Increase for binding/hole-punch clearance or note-taking space (e.g., 1in or more). Decrease to fit wider content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where content s… |
| `no_margins` | boolean | no |  | No Margins. Disable all page margins to use the entire page area. Use this for full-bleed designs where content should extend to the page edges, such as posters, certificates, or branded materials. Combine with custom CSS to ensure your content fills the page properly. |
| `print_page_range` | string | no |  | Print Page Range. Set the page range to print when you only need specific pages from the conversion. Use this to extract individual pages (e.g., "2"), specific ranges (e.g., "3-7"), or combinations (e.g., "1,4-6,last"). Ideal for creating excerpts from long documents or excluding cover pages from batch processing. |
| `content_viewport_width` | string | no | `"medium"` | Content Viewport Width. Set the viewport width for formatting the HTML content when generating a PDF. Use this to control how responsive designs render - prevent mobile styles from applying when you want desktop layout, or ensure content appears at the right width. Specify a viewport width to control content rendering, en… One of `"balanced"`, `"small"`, `"medium"`, `"large"`, `"extra-large"`. |
| `content_viewport_height` | string | no | `"auto"` | Content Viewport Height. Set the viewport height for formatting the HTML content when generating a PDF. Specify a viewport height to enforce loading of lazy-loaded images and affect vertical positioning of absolutely positioned elements within the content. One of `"auto"`, `"large"`. |
| `content_fit_mode` | string | no | `"auto"` | Content Fit Mode. Specify the mode for fitting the HTML content to the print area by upscaling or downscaling it. Use this to prevent content from being cut off at page edges or to enable smart scaling of oversized content. One of `"auto"`, `"smart-scaling"`, `"no-scaling"`, `"viewport-width"`, `"content-width"`, `"single-page"`, `"single-page-ratio"`. |
| `remove_blank_pages` | string | no | `"trailing"` | Remove Blank Pages. Specify which blank pages to exclude from the output document to create cleaner PDFs. Use "trailing" to remove empty pages at the end caused by page break issues. Use "all" to remove blank pages throughout the document when converting content with formatting quirks. Helps eliminate unwanted white p… One of `"trailing"`, `"all"`, `"none"`. |
| `header_url` | string | no |  | Header URL. Load an HTML code from the specified URL and use it as the page header. |
| `header_html` | string | no |  | Header HTML. Set the HTML header content with custom styling and dynamic page numbers. Use this to add page numbers, document titles, author names, dates, or company branding to the top of every page. Supports full HTML/CSS for complete design control. Use special CSS classes like pdfcrowd-page-number and pdfcr… |
| `header_height` | string | no |  | Header Height. Set the header height to allocate space for header content and prevent overlap with main content. Increase this if your header text is getting cut off or overlapping with page content. Must be large enough to accommodate your header HTML including any multi-line text or images. |
| `footer_url` | string | no |  | Footer URL. Load an HTML code from the specified URL and use it as the page footer. |
| `footer_html` | string | no |  | Footer HTML. Set the HTML footer content with custom styling and dynamic page numbers. Use this to add page numbers, copyright notices, document dates, or company information to the bottom of every page. Supports full HTML/CSS for complete design control. Use special CSS classes like pdfcrowd-page-number and pd… |
| `footer_height` | string | no |  | Footer Height. Set the footer height to allocate space for footer content and prevent overlap with main content. Increase this if your footer text is getting cut off or overlapping with page content. Must be large enough to accommodate your footer HTML including any multi-line text or images. |
| `no_header_footer_horizontal_margins` | boolean | no |  | No Header Footer Horizontal Margins. Disable horizontal page margins for header and footer. The header/footer contents width will be equal to the physical page width. |
| `exclude_header_on_pages` | string | no |  | Exclude Header On Pages. The page header content is not printed on the specified pages. To remove the entire header area, use the conversion config. |
| `exclude_footer_on_pages` | string | no |  | Exclude Footer On Pages. The page footer content is not printed on the specified pages. To remove the entire footer area, use the conversion config. |
| `header_footer_scale_factor` | number | no |  | Header Footer Scale Factor. Set the scaling factor (zoom) for the header and footer. |
| `page_numbering_offset` | number | no |  | Page Numbering Offset. Set the numbering offset for page numbers in header/footer HTML to continue page numbering from a previous document. Use this when generating document sections separately - for example, if you have already generated pages 1-10, set offset to 10. The next section will then start numbering at page 11… |
| `page_watermark_url` | string | no |  | Page Watermark URL. Load a file from the specified URL and apply the file as a watermark to each page of the output PDF. A watermark can be either a PDF or an image. If a multi-page file (PDF or TIFF) is used, the first page is used as the watermark. |
| `multipage_watermark_url` | string | no |  | Multipage Watermark URL. Load a file from the specified URL and apply each page of the file as a watermark to the corresponding page of the output PDF. A watermark can be either a PDF or an image. |
| `page_background_url` | string | no |  | Page Background URL. Load a file from the specified URL and apply the file as a background to each page of the output PDF. A background can be either a PDF or an image. If a multi-page file (PDF or TIFF) is used, the first page is used as the background. |
| `multipage_background_url` | string | no |  | Multipage Background URL. Load a file from the specified URL and apply each page of the file as a background to the corresponding page of the output PDF. A background can be either a PDF or an image. |
| `page_background_color` | string | no |  | Page Background Color. Set a solid background color for all pages, filling the entire page area including margins. Useful for creating branded PDFs with corporate colors, highlighting draft documents, or improving readability with off-white backgrounds. Supports transparency with RGBA format - use semi-transparent colors… |
| `use_print_media` | boolean | no |  | Use Print Media. Use the print version of the page if available via @media print CSS rules. Enable this when converting websites that have print-optimized styles. Many sites hide navigation, ads, and sidebars in print mode. Produces cleaner PDFs by using the design the website creator intended for printing. |
| `no_background` | boolean | no |  | No Background. Do not print the background graphics to create printer-friendly PDFs. Use this when documents will be physically printed to save ink costs and improve readability. Removes background colors, images, and patterns while preserving text and foreground content. Particularly useful for documents with da… |
| `disable_javascript` | boolean | no |  | Disable JavaScript. Do not execute JavaScript during conversion. Use this to improve conversion speed when JavaScript is not needed, prevent dynamic content changes, or avoid security risks from untrusted scripts. Note that disabling JavaScript means lazy-loaded images and AJAX content will not load. |
| `disable_image_loading` | boolean | no |  | Disable Image Loading. Do not load images during conversion to create text-only PDFs. Use this to significantly speed up conversion, reduce file size, or create accessible text-focused documents. Ideal for converting documentation where images are not needed, reducing bandwidth usage, or creating lightweight PDFs for ema… |
| `disable_remote_fonts` | boolean | no |  | Disable Remote Fonts. Disable loading fonts from remote sources. Use this to speed up conversion by avoiding font download delays, ensure consistent rendering with system fonts, or work around font loading failures. Note that text will fall back to system fonts, which may change the document's appearance. |
| `load_iframes` | string | no | `"all"` | Load Iframes. Specifies how iframes are handled during conversion. Use "all" to include all embedded content (videos, maps, widgets). Use "same-origin" to include only content from the same domain for security purposes. Use "none" to exclude all iframes for faster conversion and to avoid third-party content issu… One of `"all"`, `"same-origin"`, `"none"`. |
| `block_ads` | boolean | no |  | Block Ads. Automatically block common advertising networks and tracking scripts during conversion, producing cleaner PDFs with faster conversion times. Filters out third-party ad content, analytics beacons, and ad network resources. Ideal for converting news sites, blogs, or any ad-heavy content where ads dis… |
| `default_encoding` | string | no |  | Default Encoding. Specify the character encoding when the HTML lacks proper charset declaration or has incorrect encoding. Prevents garbled text for non-English content, especially legacy pages without UTF-8 encoding. Set to "utf-8" for modern content, "iso-8859-1" for Western European legacy pages, or other encodin… |
| `locale` | string | no |  | Locale. Set the locale for the conversion to control regional formatting of dates, times, and numbers. Use this when converting content for specific regions - for example, set to "en-US" for MM/DD/YYYY dates and comma thousand separators, or "de-DE" for DD.MM.YYYY dates and period thousand separators. Esse… |
| `http_auth_user_name` | string | no |  | HTTP Auth User Name. Set the HTTP authentication user name. Required to access protected web pages or staging environments. |
| `http_auth_password` | string | no |  | HTTP Auth Password. Set the HTTP authentication password. Required to access protected web pages or staging environments. |
| `cookies` | string | no |  | Cookies. Set HTTP cookies to be included in all requests made by the converter to access authenticated or session-based content. Use this when converting pages that require login, maintain user sessions, or personalize content based on cookies. Essential for converting member-only areas, dashboards, or any … |
| `verify_ssl_certificates` | boolean | no |  | Verify SSL Certificates. Enforce SSL certificate validation for secure connections, preventing conversions from sites with invalid certificates. Enable when converting from production sites with valid certificates to ensure security. When disabled, allows conversion from any HTTPS site regardless of certificate validity - … |
| `fail_on_main_url_error` | boolean | no |  | Fail On Main URL Error. Abort the conversion if the HTTP status code of the main URL is greater than or equal to 400 (client/server errors). Use this in automated workflows to catch broken URLs or authentication failures early rather than producing invalid PDFs. Ensures your system does not silently generate error page PD… |
| `fail_on_any_url_error` | boolean | no |  | Fail On Any URL Error. Abort the conversion if any sub-request (images, stylesheets, scripts) fails with HTTP 400+ errors. Use this for strict quality control when all assets must load successfully. |
| `css_page_rule_mode` | string | no | `"default"` | CSS Page Rule Mode. Specifies behavior in the presence of CSS @page rules to control which settings take precedence. Use "default" to prioritize API settings over CSS rules, ensuring consistent output regardless of input HTML. Use "mode2" to respect CSS @page rules for print-optimized HTML. This solves conflicts when … One of `"default"`, `"mode1"`, `"mode2"`. |
| `custom_css` | string | no |  | Custom CSS. Apply custom CSS to the input HTML document to modify the visual appearance and layout of your content dynamically. Use this to override default styles, adjust spacing, change fonts, or fix layout issues without modifying the source HTML. Use !important in your CSS rules to prioritize and override … |
| `custom_javascript` | string | no |  | Custom JavaScript. Run a custom JavaScript after the document is loaded and ready to print. Use this to modify page content before conversion, remove unwanted elements, or trigger specific page states. The script is intended for post-load DOM manipulation (add/remove elements, update CSS, ...). In addition to the sta… |
| `on_load_javascript` | string | no |  | On Load JavaScript. Run a custom JavaScript right after the document is loaded. The script is intended for early DOM manipulation (add/remove elements, update CSS, ...). In addition to the standard browser APIs, the custom JavaScript code can use helper functions from our JavaScript library. |
| `custom_http_header` | string | no |  | Custom HTTP Header. Set a custom HTTP header to be included in all requests made by the converter. Use this to pass authentication tokens to protected sites, add tracking headers for analytics, or provide API keys for accessing private content. Essential when converting content from APIs or internal systems that requi… |
| `javascript_delay` | number | no |  | JavaScript Delay. Wait the specified number of milliseconds to finish all JavaScript after the document is loaded. Use this to ensure lazy-loaded images, AJAX content, or animations complete before conversion. Your license defines the maximum wait time by "Max Delay" parameter. |
| `element_to_convert` | string | no |  | Element To Convert. Convert only the specified element from the main document and its children. Use this to extract specific portions of a page (like article content) while excluding navigation, headers, footers, or sidebars. The element is specified by one or more CSS selectors. If the element is not found, the conve… |
| `element_to_convert_mode` | string | no | `"cut-out"` | Element To Convert Mode. Control how CSS styles are applied when converting only part of a page. The "cut-out" option extracts the element into a new document root, which may break CSS selectors like "body > div". The "remove-siblings" option keeps the element in its original DOM position but deletes other elements, preser… One of `"cut-out"`, `"remove-siblings"`, `"hide-siblings"`. |
| `wait_for_element` | string | no |  | Wait For Element. Wait for the specified element in a source document. Use this when specific dynamic content must be ready before conversion, avoiding unnecessary delays from a fixed JavaScript delay. The element is specified by one or more CSS selectors. The element is searched for in the main document and all ifr… |
| `auto_detect_element_to_convert` | boolean | no |  | Auto Detect Element To Convert. The main HTML element for conversion is detected automatically. Use this when you want to extract article or main content without knowing the exact CSS selector, automatically excluding navigation and sidebars. |
| `readability_enhancements` | string | no | `"none"` | Readability Enhancements. Automatically enhance the input HTML to improve readability by removing clutter and reformatting content. Use this when converting web pages with excessive navigation, ads, or sidebars that distract from the main content. Different versions (v1-v4) use progressively aggressive algorithms - start wi… One of `"none"`, `"readability-v1"`, `"readability-v2"`, `"readability-v3"`, `"readability-v4"`. |
| `scale_factor` | number | no |  | Scale Factor. Set the scaling factor (zoom) for the main page area to fit content better. Use values below 100% to shrink oversized content that is getting cut off at page edges. Use values above 100% to enlarge small content for better readability. Common use cases include shrinking wide tables to fit (70-80%),… |
| `jpeg_quality` | number | no |  | JPEG Quality. Set the quality of embedded JPEG images to balance file size and visual quality. Use 100% for archival documents or when image quality is critical. Use 70-85% for web distribution to significantly reduce file size with minimal visible quality loss. Use lower values (50-60%) only when file size is m… |
| `convert_images_to_jpeg` | string | no | `"none"` | Convert Images To JPEG. Specify which image types will be converted to JPEG to reduce PDF file size. Use "opaque" to convert only non-transparent images (safe for most documents). Use "all" to convert everything including transparent images (transparent areas become white). Use "none" to preserve original image formats. I… One of `"none"`, `"opaque"`, `"all"`. |
| `image_dpi` | number | no |  | Image DPI. Set the DPI of images in PDF to control resolution and file size. Use 300 DPI for professional printing, 150 DPI for everyday documents, 96 DPI for screen-only viewing, or 72 DPI for web distribution. Lower DPI creates smaller files but reduces image quality. Use 0 to preserve original image resolu… |
| `enable_pdf_forms` | boolean | no |  | Enable PDF Forms. Convert HTML forms to fillable PDF forms that users can complete in PDF readers. Use this to create interactive PDFs from HTML forms. Ideal for creating fillable applications, surveys, or order forms that work offline. Details can be found in the blog post. |
| `linearize` | boolean | no |  | Linearize. Create linearized PDF. This is also known as Fast Web View. Use this to optimize PDFs for progressive download, allowing users to start viewing the first page while the rest downloads. |
| `encrypt` | boolean | no |  | Encrypt. Encrypt the PDF to prevent search engines from indexing the contents and add an extra layer of security. Use this for confidential documents, internal reports, or any content you do not want appearing in search results. Combine with a password to require authentication for viewing, or just use encr… |
| `user_password` | string | no |  | User Password. Protect the PDF with a user password to restrict who can open and view the document. Recipients must enter this password to view the PDF. Use this for confidential documents, sensitive data, or content distribution where you want to control access. Combine with permission flags to restrict what use… |
| `owner_password` | string | no |  | Owner Password. Protect the PDF with an owner password for administrative control. This password allows changing permissions, passwords, and document restrictions - like a master key. Use different user and owner passwords to give recipients restricted access while retaining full control. The owner password should… |
| `no_print` | boolean | no |  | No Print. Disallow printing of the output PDF to protect sensitive content. Use this for confidential documents, copyrighted materials, or preview versions you want to restrict. |
| `no_modify` | boolean | no |  | No Modify. Disallow modification of the output PDF to maintain document integrity. Use this for official documents, contracts, or records that should not be altered after creation. Prevents recipients from editing content, adding annotations, or extracting pages. |
| `no_copy` | boolean | no |  | No Copy. Disallow text and graphics extraction from the output PDF to protect copyrighted content. Use this for ebooks, proprietary documents, or materials where you want to prevent easy copying and redistribution. |
| `title` | string | no |  | Title. Set the title of the PDF that appears in PDF reader title bars and document properties. Use descriptive titles for better organization and searchability in document management systems. This metadata helps users identify documents when multiple PDFs are open and improves accessibility for screen rea… |
| `subject` | string | no |  | Subject. Set the subject of the PDF to categorize or summarize the document content. Use this to add searchable metadata for document management systems, improve organization in large PDF libraries, or provide context about the document's purpose. Appears in PDF properties dialog. |
| `author` | string | no |  | Author. Set the author of the PDF for attribution and document tracking. Use this to identify who created the document, important for official documents, reports, or publications. This metadata appears in PDF properties and helps with document management and version control. |
| `keywords` | string | no |  | Keywords. Associate keywords with the document to improve searchability in document management systems. Use relevant terms that describe the content, making it easier to find documents later. Separate multiple keywords with commas. Particularly useful for large document repositories or DAM systems. |
| `extract_meta_tags` | boolean | no |  | Extract Meta Tags. Extract meta tags (author, keywords and description) from the input HTML and automatically populate PDF metadata. Use this when converting web pages that already have proper HTML meta tags, saving you from manually setting title, author, and keywords. Ideal for automated conversion workflows where … |
| `page_layout` | string | no |  | Page Layout. Control how pages appear when the PDF opens in viewers that respect these preferences. "single-page" for focused reading one page at a time. "one-column" for continuous scrolling like a web page. "two-column-left" for book-like layouts with odd pages on left (international standard). "two-column-ri… One of `"single-page"`, `"one-column"`, `"two-column-left"`, `"two-column-right"`. |
| `page_mode` | string | no |  | Page Mode. Control the initial display mode when the PDF opens. "full-screen" for presentations and kiosk displays where you want an immersive experience. "thumbnails" for long documents where visual page navigation is helpful. "outlines" for structured documents with bookmarks/table of contents. One of `"full-screen"`, `"thumbnails"`, `"outlines"`. |
| `initial_zoom_type` | string | no |  | Initial Zoom Type. Control how the PDF is initially zoomed when opened. One of `"fit-width"`, `"fit-height"`, `"fit-page"`. |
| `initial_page` | number | no |  | Initial Page. Display the specified page when the document is opened. |
| `initial_zoom` | number | no |  | Initial Zoom. Specify the initial page zoom in percents when the document is opened. |
| `hide_toolbar` | boolean | no |  | Hide Toolbar. Hide the viewer's toolbar when the PDF is opened to provide a cleaner, more focused reading experience. Use this for presentations, kiosk displays, or immersive reading where you want minimal UI distractions. |
| `hide_menubar` | boolean | no |  | Hide Menubar. Hide the viewer's menu bar when the PDF is opened for a cleaner interface. Use this for kiosk mode, presentations, or embedded PDFs where you want to minimize UI elements. |
| `hide_window_ui` | boolean | no |  | Hide Window UI. Hide user interface elements like scroll bars and navigation controls when the PDF opens. Use this for presentation mode, digital signage, or embedded PDFs where you want the most minimal interface possible. Combines with other UI hiding options for full-screen immersive viewing. |
| `fit_window` | boolean | no |  | Fit Window. Resize the PDF viewer window to fit the size of the first displayed page when opened. Use this to ensure the PDF opens at an appropriate size rather than filling the entire screen. Particularly useful for small documents, forms, or certificates that look better at actual size. |
| `center_window` | boolean | no |  | Center Window. Position the PDF viewer window in the center of the screen when opened. Use this with window resizing to create a professional, centered display for forms, certificates, or small documents. Improves the initial viewing experience by avoiding corner-positioned windows. |
| `display_title` | boolean | no |  | Display Title. Display the title of the HTML document in the PDF viewer's title bar instead of the filename. Use this to show more descriptive titles when PDFs are opened - particularly useful when the filename is cryptic or auto-generated. Improves user experience by showing meaningful document names. |
| `right_to_left` | boolean | no |  | Right To Left. Set the predominant reading order for text to right-to-left. This option has no direct effect on the document's contents or page numbering but can be used to determine the relative positioning of pages when displayed side by side or printed n-up. |
| `data_string` | string | no |  | Data String. Set the input data for template rendering. The data format can be JSON, XML, YAML or CSV. |
| `data_format` | string | no | `"auto"` | Data Format. Specify the input data format. Use "auto" for automatic detection or explicitly set to JSON, XML, YAML, or CSV when format is known. One of `"auto"`, `"json"`, `"xml"`, `"yaml"`, `"csv"`. |
| `data_ignore_undefined` | boolean | no |  | Data Ignore Undefined. Ignore undefined variables in the HTML template. The default mode is strict so any undefined variable causes the conversion to fail. You can use {% if variable is defined %} to check if the variable is defined. |
| `data_auto_escape` | boolean | no |  | Data Auto Escape. Auto escape HTML symbols in the input data before placing them into the output. |
| `data_trim_blocks` | boolean | no |  | Data Trim Blocks. Auto trim whitespace around each template command block. |
| `data_options` | string | no |  | Data Options. Set the advanced data options as comma separated key=value pairs: csv_delimiter - The CSV data delimiter, the default is ,. xml_remove_root - Remove the root XML element from the input data. data_root - The name of the root element inserted into the input data without a root node (e.g. CSV), the de… |
| `debug_log` | boolean | no |  | Debug Log. Turn on debug logging to troubleshoot conversion issues. Details about the conversion process, including resource loading, rendering steps, and error messages are stored in the debug log. Use this when conversions fail or produce unexpected results. |
| `tag` | string | no |  | Tag. Tag the conversion with a custom value for tracking and analytics. Use this to categorize conversions by customer ID, document type, or business unit. The tag appears in conversion statistics. A value longer than 32 characters is cut off. |
| `http_proxy` | string | no |  | HTTP Proxy. A proxy server used by the conversion process for accessing the source URLs with HTTP scheme. This can help circumvent regional restrictions or provide limited access to your intranet. |
| `https_proxy` | string | no |  | HTTPS Proxy. A proxy server used by the conversion process for accessing the source URLs with HTTPS scheme. This can help circumvent regional restrictions or provide limited access to your intranet. |
| `layout_dpi` | number | no |  | Layout DPI. Set the internal DPI resolution used for positioning of PDF contents. It can help in situations where there are small inaccuracies in the PDF. It is recommended to use values that are a multiple of 72, such as 288 or 360. |
| `main_document_css_annotation` | boolean | no |  | Main Document CSS Annotation. Add special CSS classes to the main document's body element. This allows applying custom styling based on these classes: pdfcrowd-page-X - where X is the current page number pdfcrowd-page-odd - odd page pdfcrowd-page-even - even page. |
| `header_footer_css_annotation` | boolean | no |  | Header Footer CSS Annotation. Add special CSS classes to the header/footer's body element. This allows applying custom styling based on these classes: pdfcrowd-page-X - where X is the current page number pdfcrowd-page-count-X - where X is the total page count pdfcrowd-page-first - the first page pdfcrowd-page-last - the last pa… |
| `conversion_config` | string | no |  | Conversion Config. Configure conversion via JSON. The configuration defines various page settings for individual PDF pages or ranges of pages. It provides flexibility in designing each page of the PDF, giving control over each page's size, header, footer, etc. If a page or parameter is not explicitly specified, the s… |
| `converter_version` | string | no | `"24.04"` | Converter Version. Set the converter version. Different versions may produce different output. Choose which one provides the best output for your case. One of `"24.04"`, `"20.10"`, `"18.10"`. |
| `page_watermark` | file | no |  | Page Watermark. Apply the first page of a watermark PDF to every page of the output PDF. Use this to add transparent overlays like "DRAFT" stamps, security markings, or branding elements that appear on top of content. Ideal for confidential document marking or adding protective overlays. Files are not supported; an action that needs one fails. |
| `multipage_watermark` | file | no |  | Multipage Watermark. Apply each page of a watermark PDF to the corresponding page of the output PDF. Use this for page-specific watermarks where different pages need different overlays - for example, different approval stamps per department. If the watermark has fewer pages than the output, the last watermark page is r… Files are not supported; an action that needs one fails. |
| `page_background` | file | no |  | Page Background. Apply the first page of a background PDF to every page of the output PDF. Use this to add letterheads, branded templates, or decorative backgrounds that appear behind your content. Backgrounds appear beneath content, while watermarks layer on top. Perfect for adding company letterheads to reports o… Files are not supported; an action that needs one fails. |
| `multipage_background` | file | no |  | Multipage Background. Apply each page of a background PDF to the corresponding page of the output PDF. Use this for page-specific backgrounds where each page needs a different template - for example, different letterheads for front and back pages. If the background has fewer pages than the output, the last background pa… Files are not supported; an action that needs one fails. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `html_to_pdf`

**Convert HTML to PDF.** Render a raw HTML string into a PDF file via the Pdfcrowd API, returning the generated document. Choose this when you already have HTML markup (e.g. a generated invoice or report) rather than a live page URL (use Convert URL to PDF for a URL). Supports extensive layout, header/footer, watermark, and security options, plus template data injection. Not idempotent: each call performs a fresh conversion that produces a new file and consumes account credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `htmlContent` | string | yes |  | HTML Content. The HTML content to convert to PDF. |
| `outputFilename` | string | no | `"document.pdf"` | Output Filename. The filename for the generated PDF. |
| `page_size` | string | no | `"A4"` | Page Size. Set the output page size using standard formats (A4, Letter, A3, etc.). Use A4 for international documents, Letter for US-based content, or larger sizes like A3 for posters and presentations. One of `"A0"`, `"A1"`, `"A2"`, `"A3"`, `"A4"`, `"A5"`, `"A6"`, `"Letter"`. |
| `page_width` | string | no |  | Page Width. Set custom page dimensions when standard sizes don't fit your needs. Useful for banners, receipts, custom forms, or when matching specific printing equipment. The safe maximum is 200in - larger sizes may fail to open in some PDF viewers. For standard sizes like A4 or Letter, use the predefined page… |
| `page_height` | string | no |  | Page Height. Set custom page height for specific formats like receipts, banners, or legal documents. Set to "-1" for a single-page PDF that expands to fit all content vertically - ideal for web pages, infographics, or documents where page breaks are undesirable. The safe maximum is 200in otherwise some viewers … |
| `orientation` | string | no | `"portrait"` | Orientation. Set the output page orientation to portrait or landscape. Use landscape for wide content like spreadsheets, charts, or dashboards. Use portrait for standard documents and text-heavy content. One of `"landscape"`, `"portrait"`. |
| `margin_top` | string | no |  | Margin Top. Control white space at the top of the page. Increase for header space, formal documents, or annotation room (e.g., 1in or more). Decrease to maximize content area or fit more content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affe… |
| `margin_right` | string | no |  | Margin Right. Control white space on the right edge of the page. Increase for binding/hole-punch clearance or note-taking space (e.g., 1in or more). Decrease to fit wider content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where content … |
| `margin_bottom` | string | no |  | Margin Bottom. Control white space at the bottom of the page. Increase for footer space, page numbers, or formal documents (e.g., 1in or more). Decrease to fit more content per page (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where conten… |
| `margin_left` | string | no |  | Margin Left. Control white space on the left edge of the page. Increase for binding/hole-punch clearance or note-taking space (e.g., 1in or more). Decrease to fit wider content (e.g., 5mm to 10mm). Default 0.4in balances readability with space efficiency. Set to 0 for full-bleed designs. Affects where content s… |
| `no_margins` | boolean | no |  | No Margins. Disable all page margins to use the entire page area. Use this for full-bleed designs where content should extend to the page edges, such as posters, certificates, or branded materials. Combine with custom CSS to ensure your content fills the page properly. |
| `print_page_range` | string | no |  | Print Page Range. Set the page range to print when you only need specific pages from the conversion. Use this to extract individual pages (e.g., "2"), specific ranges (e.g., "3-7"), or combinations (e.g., "1,4-6,last"). Ideal for creating excerpts from long documents or excluding cover pages from batch processing. |
| `content_viewport_width` | string | no | `"medium"` | Content Viewport Width. Set the viewport width for formatting the HTML content when generating a PDF. Use this to control how responsive designs render - prevent mobile styles from applying when you want desktop layout, or ensure content appears at the right width. Specify a viewport width to control content rendering, en… One of `"balanced"`, `"small"`, `"medium"`, `"large"`, `"extra-large"`. |
| `content_viewport_height` | string | no | `"auto"` | Content Viewport Height. Set the viewport height for formatting the HTML content when generating a PDF. Specify a viewport height to enforce loading of lazy-loaded images and affect vertical positioning of absolutely positioned elements within the content. One of `"auto"`, `"large"`. |
| `content_fit_mode` | string | no | `"auto"` | Content Fit Mode. Specify the mode for fitting the HTML content to the print area by upscaling or downscaling it. Use this to prevent content from being cut off at page edges or to enable smart scaling of oversized content. One of `"auto"`, `"smart-scaling"`, `"no-scaling"`, `"viewport-width"`, `"content-width"`, `"single-page"`, `"single-page-ratio"`. |
| `remove_blank_pages` | string | no | `"trailing"` | Remove Blank Pages. Specify which blank pages to exclude from the output document to create cleaner PDFs. Use "trailing" to remove empty pages at the end caused by page break issues. Use "all" to remove blank pages throughout the document when converting content with formatting quirks. Helps eliminate unwanted white p… One of `"trailing"`, `"all"`, `"none"`. |
| `header_url` | string | no |  | Header URL. Load an HTML code from the specified URL and use it as the page header. |
| `header_html` | string | no |  | Header HTML. Set the HTML header content with custom styling and dynamic page numbers. Use this to add page numbers, document titles, author names, dates, or company branding to the top of every page. Supports full HTML/CSS for complete design control. Use special CSS classes like pdfcrowd-page-number and pdfcr… |
| `header_height` | string | no |  | Header Height. Set the header height to allocate space for header content and prevent overlap with main content. Increase this if your header text is getting cut off or overlapping with page content. Must be large enough to accommodate your header HTML including any multi-line text or images. |
| `footer_url` | string | no |  | Footer URL. Load an HTML code from the specified URL and use it as the page footer. |
| `footer_html` | string | no |  | Footer HTML. Set the HTML footer content with custom styling and dynamic page numbers. Use this to add page numbers, copyright notices, document dates, or company information to the bottom of every page. Supports full HTML/CSS for complete design control. Use special CSS classes like pdfcrowd-page-number and pd… |
| `footer_height` | string | no |  | Footer Height. Set the footer height to allocate space for footer content and prevent overlap with main content. Increase this if your footer text is getting cut off or overlapping with page content. Must be large enough to accommodate your footer HTML including any multi-line text or images. |
| `no_header_footer_horizontal_margins` | boolean | no |  | No Header Footer Horizontal Margins. Disable horizontal page margins for header and footer. The header/footer contents width will be equal to the physical page width. |
| `exclude_header_on_pages` | string | no |  | Exclude Header On Pages. The page header content is not printed on the specified pages. To remove the entire header area, use the conversion config. |
| `exclude_footer_on_pages` | string | no |  | Exclude Footer On Pages. The page footer content is not printed on the specified pages. To remove the entire footer area, use the conversion config. |
| `header_footer_scale_factor` | number | no |  | Header Footer Scale Factor. Set the scaling factor (zoom) for the header and footer. |
| `page_numbering_offset` | number | no |  | Page Numbering Offset. Set the numbering offset for page numbers in header/footer HTML to continue page numbering from a previous document. Use this when generating document sections separately - for example, if you have already generated pages 1-10, set offset to 10. The next section will then start numbering at page 11… |
| `page_watermark_url` | string | no |  | Page Watermark URL. Load a file from the specified URL and apply the file as a watermark to each page of the output PDF. A watermark can be either a PDF or an image. If a multi-page file (PDF or TIFF) is used, the first page is used as the watermark. |
| `multipage_watermark_url` | string | no |  | Multipage Watermark URL. Load a file from the specified URL and apply each page of the file as a watermark to the corresponding page of the output PDF. A watermark can be either a PDF or an image. |
| `page_background_url` | string | no |  | Page Background URL. Load a file from the specified URL and apply the file as a background to each page of the output PDF. A background can be either a PDF or an image. If a multi-page file (PDF or TIFF) is used, the first page is used as the background. |
| `multipage_background_url` | string | no |  | Multipage Background URL. Load a file from the specified URL and apply each page of the file as a background to the corresponding page of the output PDF. A background can be either a PDF or an image. |
| `page_background_color` | string | no |  | Page Background Color. Set a solid background color for all pages, filling the entire page area including margins. Useful for creating branded PDFs with corporate colors, highlighting draft documents, or improving readability with off-white backgrounds. Supports transparency with RGBA format - use semi-transparent colors… |
| `use_print_media` | boolean | no |  | Use Print Media. Use the print version of the page if available via @media print CSS rules. Enable this when converting websites that have print-optimized styles. Many sites hide navigation, ads, and sidebars in print mode. Produces cleaner PDFs by using the design the website creator intended for printing. |
| `no_background` | boolean | no |  | No Background. Do not print the background graphics to create printer-friendly PDFs. Use this when documents will be physically printed to save ink costs and improve readability. Removes background colors, images, and patterns while preserving text and foreground content. Particularly useful for documents with da… |
| `disable_javascript` | boolean | no |  | Disable JavaScript. Do not execute JavaScript during conversion. Use this to improve conversion speed when JavaScript is not needed, prevent dynamic content changes, or avoid security risks from untrusted scripts. Note that disabling JavaScript means lazy-loaded images and AJAX content will not load. |
| `disable_image_loading` | boolean | no |  | Disable Image Loading. Do not load images during conversion to create text-only PDFs. Use this to significantly speed up conversion, reduce file size, or create accessible text-focused documents. Ideal for converting documentation where images are not needed, reducing bandwidth usage, or creating lightweight PDFs for ema… |
| `disable_remote_fonts` | boolean | no |  | Disable Remote Fonts. Disable loading fonts from remote sources. Use this to speed up conversion by avoiding font download delays, ensure consistent rendering with system fonts, or work around font loading failures. Note that text will fall back to system fonts, which may change the document's appearance. |
| `load_iframes` | string | no | `"all"` | Load Iframes. Specifies how iframes are handled during conversion. Use "all" to include all embedded content (videos, maps, widgets). Use "same-origin" to include only content from the same domain for security purposes. Use "none" to exclude all iframes for faster conversion and to avoid third-party content issu… One of `"all"`, `"same-origin"`, `"none"`. |
| `block_ads` | boolean | no |  | Block Ads. Automatically block common advertising networks and tracking scripts during conversion, producing cleaner PDFs with faster conversion times. Filters out third-party ad content, analytics beacons, and ad network resources. Ideal for converting news sites, blogs, or any ad-heavy content where ads dis… |
| `default_encoding` | string | no |  | Default Encoding. Specify the character encoding when the HTML lacks proper charset declaration or has incorrect encoding. Prevents garbled text for non-English content, especially legacy pages without UTF-8 encoding. Set to "utf-8" for modern content, "iso-8859-1" for Western European legacy pages, or other encodin… |
| `locale` | string | no |  | Locale. Set the locale for the conversion to control regional formatting of dates, times, and numbers. Use this when converting content for specific regions - for example, set to "en-US" for MM/DD/YYYY dates and comma thousand separators, or "de-DE" for DD.MM.YYYY dates and period thousand separators. Esse… |
| `http_auth_user_name` | string | no |  | HTTP Auth User Name. Set the HTTP authentication user name. Required to access protected web pages or staging environments. |
| `http_auth_password` | string | no |  | HTTP Auth Password. Set the HTTP authentication password. Required to access protected web pages or staging environments. |
| `cookies` | string | no |  | Cookies. Set HTTP cookies to be included in all requests made by the converter to access authenticated or session-based content. Use this when converting pages that require login, maintain user sessions, or personalize content based on cookies. Essential for converting member-only areas, dashboards, or any … |
| `verify_ssl_certificates` | boolean | no |  | Verify SSL Certificates. Enforce SSL certificate validation for secure connections, preventing conversions from sites with invalid certificates. Enable when converting from production sites with valid certificates to ensure security. When disabled, allows conversion from any HTTPS site regardless of certificate validity - … |
| `fail_on_main_url_error` | boolean | no |  | Fail On Main URL Error. Abort the conversion if the HTTP status code of the main URL is greater than or equal to 400 (client/server errors). Use this in automated workflows to catch broken URLs or authentication failures early rather than producing invalid PDFs. Ensures your system does not silently generate error page PD… |
| `fail_on_any_url_error` | boolean | no |  | Fail On Any URL Error. Abort the conversion if any sub-request (images, stylesheets, scripts) fails with HTTP 400+ errors. Use this for strict quality control when all assets must load successfully. |
| `css_page_rule_mode` | string | no | `"default"` | CSS Page Rule Mode. Specifies behavior in the presence of CSS @page rules to control which settings take precedence. Use "default" to prioritize API settings over CSS rules, ensuring consistent output regardless of input HTML. Use "mode2" to respect CSS @page rules for print-optimized HTML. This solves conflicts when … One of `"default"`, `"mode1"`, `"mode2"`. |
| `custom_css` | string | no |  | Custom CSS. Apply custom CSS to the input HTML document to modify the visual appearance and layout of your content dynamically. Use this to override default styles, adjust spacing, change fonts, or fix layout issues without modifying the source HTML. Use !important in your CSS rules to prioritize and override … |
| `custom_javascript` | string | no |  | Custom JavaScript. Run a custom JavaScript after the document is loaded and ready to print. Use this to modify page content before conversion, remove unwanted elements, or trigger specific page states. The script is intended for post-load DOM manipulation (add/remove elements, update CSS, ...). In addition to the sta… |
| `on_load_javascript` | string | no |  | On Load JavaScript. Run a custom JavaScript right after the document is loaded. The script is intended for early DOM manipulation (add/remove elements, update CSS, ...). In addition to the standard browser APIs, the custom JavaScript code can use helper functions from our JavaScript library. |
| `custom_http_header` | string | no |  | Custom HTTP Header. Set a custom HTTP header to be included in all requests made by the converter. Use this to pass authentication tokens to protected sites, add tracking headers for analytics, or provide API keys for accessing private content. Essential when converting content from APIs or internal systems that requi… |
| `javascript_delay` | number | no |  | JavaScript Delay. Wait the specified number of milliseconds to finish all JavaScript after the document is loaded. Use this to ensure lazy-loaded images, AJAX content, or animations complete before conversion. Your license defines the maximum wait time by "Max Delay" parameter. |
| `element_to_convert` | string | no |  | Element To Convert. Convert only the specified element from the main document and its children. Use this to extract specific portions of a page (like article content) while excluding navigation, headers, footers, or sidebars. The element is specified by one or more CSS selectors. If the element is not found, the conve… |
| `element_to_convert_mode` | string | no | `"cut-out"` | Element To Convert Mode. Control how CSS styles are applied when converting only part of a page. The "cut-out" option extracts the element into a new document root, which may break CSS selectors like "body > div". The "remove-siblings" option keeps the element in its original DOM position but deletes other elements, preser… One of `"cut-out"`, `"remove-siblings"`, `"hide-siblings"`. |
| `wait_for_element` | string | no |  | Wait For Element. Wait for the specified element in a source document. Use this when specific dynamic content must be ready before conversion, avoiding unnecessary delays from a fixed JavaScript delay. The element is specified by one or more CSS selectors. The element is searched for in the main document and all ifr… |
| `auto_detect_element_to_convert` | boolean | no |  | Auto Detect Element To Convert. The main HTML element for conversion is detected automatically. Use this when you want to extract article or main content without knowing the exact CSS selector, automatically excluding navigation and sidebars. |
| `readability_enhancements` | string | no | `"none"` | Readability Enhancements. Automatically enhance the input HTML to improve readability by removing clutter and reformatting content. Use this when converting web pages with excessive navigation, ads, or sidebars that distract from the main content. Different versions (v1-v4) use progressively aggressive algorithms - start wi… One of `"none"`, `"readability-v1"`, `"readability-v2"`, `"readability-v3"`, `"readability-v4"`. |
| `scale_factor` | number | no |  | Scale Factor. Set the scaling factor (zoom) for the main page area to fit content better. Use values below 100% to shrink oversized content that is getting cut off at page edges. Use values above 100% to enlarge small content for better readability. Common use cases include shrinking wide tables to fit (70-80%),… |
| `jpeg_quality` | number | no |  | JPEG Quality. Set the quality of embedded JPEG images to balance file size and visual quality. Use 100% for archival documents or when image quality is critical. Use 70-85% for web distribution to significantly reduce file size with minimal visible quality loss. Use lower values (50-60%) only when file size is m… |
| `convert_images_to_jpeg` | string | no | `"none"` | Convert Images To JPEG. Specify which image types will be converted to JPEG to reduce PDF file size. Use "opaque" to convert only non-transparent images (safe for most documents). Use "all" to convert everything including transparent images (transparent areas become white). Use "none" to preserve original image formats. I… One of `"none"`, `"opaque"`, `"all"`. |
| `image_dpi` | number | no |  | Image DPI. Set the DPI of images in PDF to control resolution and file size. Use 300 DPI for professional printing, 150 DPI for everyday documents, 96 DPI for screen-only viewing, or 72 DPI for web distribution. Lower DPI creates smaller files but reduces image quality. Use 0 to preserve original image resolu… |
| `enable_pdf_forms` | boolean | no |  | Enable PDF Forms. Convert HTML forms to fillable PDF forms that users can complete in PDF readers. Use this to create interactive PDFs from HTML forms. Ideal for creating fillable applications, surveys, or order forms that work offline. Details can be found in the blog post. |
| `linearize` | boolean | no |  | Linearize. Create linearized PDF. This is also known as Fast Web View. Use this to optimize PDFs for progressive download, allowing users to start viewing the first page while the rest downloads. |
| `encrypt` | boolean | no |  | Encrypt. Encrypt the PDF to prevent search engines from indexing the contents and add an extra layer of security. Use this for confidential documents, internal reports, or any content you do not want appearing in search results. Combine with a password to require authentication for viewing, or just use encr… |
| `user_password` | string | no |  | User Password. Protect the PDF with a user password to restrict who can open and view the document. Recipients must enter this password to view the PDF. Use this for confidential documents, sensitive data, or content distribution where you want to control access. Combine with permission flags to restrict what use… |
| `owner_password` | string | no |  | Owner Password. Protect the PDF with an owner password for administrative control. This password allows changing permissions, passwords, and document restrictions - like a master key. Use different user and owner passwords to give recipients restricted access while retaining full control. The owner password should… |
| `no_print` | boolean | no |  | No Print. Disallow printing of the output PDF to protect sensitive content. Use this for confidential documents, copyrighted materials, or preview versions you want to restrict. |
| `no_modify` | boolean | no |  | No Modify. Disallow modification of the output PDF to maintain document integrity. Use this for official documents, contracts, or records that should not be altered after creation. Prevents recipients from editing content, adding annotations, or extracting pages. |
| `no_copy` | boolean | no |  | No Copy. Disallow text and graphics extraction from the output PDF to protect copyrighted content. Use this for ebooks, proprietary documents, or materials where you want to prevent easy copying and redistribution. |
| `title` | string | no |  | Title. Set the title of the PDF that appears in PDF reader title bars and document properties. Use descriptive titles for better organization and searchability in document management systems. This metadata helps users identify documents when multiple PDFs are open and improves accessibility for screen rea… |
| `subject` | string | no |  | Subject. Set the subject of the PDF to categorize or summarize the document content. Use this to add searchable metadata for document management systems, improve organization in large PDF libraries, or provide context about the document's purpose. Appears in PDF properties dialog. |
| `author` | string | no |  | Author. Set the author of the PDF for attribution and document tracking. Use this to identify who created the document, important for official documents, reports, or publications. This metadata appears in PDF properties and helps with document management and version control. |
| `keywords` | string | no |  | Keywords. Associate keywords with the document to improve searchability in document management systems. Use relevant terms that describe the content, making it easier to find documents later. Separate multiple keywords with commas. Particularly useful for large document repositories or DAM systems. |
| `extract_meta_tags` | boolean | no |  | Extract Meta Tags. Extract meta tags (author, keywords and description) from the input HTML and automatically populate PDF metadata. Use this when converting web pages that already have proper HTML meta tags, saving you from manually setting title, author, and keywords. Ideal for automated conversion workflows where … |
| `page_layout` | string | no |  | Page Layout. Control how pages appear when the PDF opens in viewers that respect these preferences. "single-page" for focused reading one page at a time. "one-column" for continuous scrolling like a web page. "two-column-left" for book-like layouts with odd pages on left (international standard). "two-column-ri… One of `"single-page"`, `"one-column"`, `"two-column-left"`, `"two-column-right"`. |
| `page_mode` | string | no |  | Page Mode. Control the initial display mode when the PDF opens. "full-screen" for presentations and kiosk displays where you want an immersive experience. "thumbnails" for long documents where visual page navigation is helpful. "outlines" for structured documents with bookmarks/table of contents. One of `"full-screen"`, `"thumbnails"`, `"outlines"`. |
| `initial_zoom_type` | string | no |  | Initial Zoom Type. Control how the PDF is initially zoomed when opened. One of `"fit-width"`, `"fit-height"`, `"fit-page"`. |
| `initial_page` | number | no |  | Initial Page. Display the specified page when the document is opened. |
| `initial_zoom` | number | no |  | Initial Zoom. Specify the initial page zoom in percents when the document is opened. |
| `hide_toolbar` | boolean | no |  | Hide Toolbar. Hide the viewer's toolbar when the PDF is opened to provide a cleaner, more focused reading experience. Use this for presentations, kiosk displays, or immersive reading where you want minimal UI distractions. |
| `hide_menubar` | boolean | no |  | Hide Menubar. Hide the viewer's menu bar when the PDF is opened for a cleaner interface. Use this for kiosk mode, presentations, or embedded PDFs where you want to minimize UI elements. |
| `hide_window_ui` | boolean | no |  | Hide Window UI. Hide user interface elements like scroll bars and navigation controls when the PDF opens. Use this for presentation mode, digital signage, or embedded PDFs where you want the most minimal interface possible. Combines with other UI hiding options for full-screen immersive viewing. |
| `fit_window` | boolean | no |  | Fit Window. Resize the PDF viewer window to fit the size of the first displayed page when opened. Use this to ensure the PDF opens at an appropriate size rather than filling the entire screen. Particularly useful for small documents, forms, or certificates that look better at actual size. |
| `center_window` | boolean | no |  | Center Window. Position the PDF viewer window in the center of the screen when opened. Use this with window resizing to create a professional, centered display for forms, certificates, or small documents. Improves the initial viewing experience by avoiding corner-positioned windows. |
| `display_title` | boolean | no |  | Display Title. Display the title of the HTML document in the PDF viewer's title bar instead of the filename. Use this to show more descriptive titles when PDFs are opened - particularly useful when the filename is cryptic or auto-generated. Improves user experience by showing meaningful document names. |
| `right_to_left` | boolean | no |  | Right To Left. Set the predominant reading order for text to right-to-left. This option has no direct effect on the document's contents or page numbering but can be used to determine the relative positioning of pages when displayed side by side or printed n-up. |
| `data_string` | string | no |  | Data String. Set the input data for template rendering. The data format can be JSON, XML, YAML or CSV. |
| `data_format` | string | no | `"auto"` | Data Format. Specify the input data format. Use "auto" for automatic detection or explicitly set to JSON, XML, YAML, or CSV when format is known. One of `"auto"`, `"json"`, `"xml"`, `"yaml"`, `"csv"`. |
| `data_ignore_undefined` | boolean | no |  | Data Ignore Undefined. Ignore undefined variables in the HTML template. The default mode is strict so any undefined variable causes the conversion to fail. You can use {% if variable is defined %} to check if the variable is defined. |
| `data_auto_escape` | boolean | no |  | Data Auto Escape. Auto escape HTML symbols in the input data before placing them into the output. |
| `data_trim_blocks` | boolean | no |  | Data Trim Blocks. Auto trim whitespace around each template command block. |
| `data_options` | string | no |  | Data Options. Set the advanced data options as comma separated key=value pairs: csv_delimiter - The CSV data delimiter, the default is ,. xml_remove_root - Remove the root XML element from the input data. data_root - The name of the root element inserted into the input data without a root node (e.g. CSV), the de… |
| `debug_log` | boolean | no |  | Debug Log. Turn on debug logging to troubleshoot conversion issues. Details about the conversion process, including resource loading, rendering steps, and error messages are stored in the debug log. Use this when conversions fail or produce unexpected results. |
| `tag` | string | no |  | Tag. Tag the conversion with a custom value for tracking and analytics. Use this to categorize conversions by customer ID, document type, or business unit. The tag appears in conversion statistics. A value longer than 32 characters is cut off. |
| `http_proxy` | string | no |  | HTTP Proxy. A proxy server used by the conversion process for accessing the source URLs with HTTP scheme. This can help circumvent regional restrictions or provide limited access to your intranet. |
| `https_proxy` | string | no |  | HTTPS Proxy. A proxy server used by the conversion process for accessing the source URLs with HTTPS scheme. This can help circumvent regional restrictions or provide limited access to your intranet. |
| `layout_dpi` | number | no |  | Layout DPI. Set the internal DPI resolution used for positioning of PDF contents. It can help in situations where there are small inaccuracies in the PDF. It is recommended to use values that are a multiple of 72, such as 288 or 360. |
| `main_document_css_annotation` | boolean | no |  | Main Document CSS Annotation. Add special CSS classes to the main document's body element. This allows applying custom styling based on these classes: pdfcrowd-page-X - where X is the current page number pdfcrowd-page-odd - odd page pdfcrowd-page-even - even page. |
| `header_footer_css_annotation` | boolean | no |  | Header Footer CSS Annotation. Add special CSS classes to the header/footer's body element. This allows applying custom styling based on these classes: pdfcrowd-page-X - where X is the current page number pdfcrowd-page-count-X - where X is the total page count pdfcrowd-page-first - the first page pdfcrowd-page-last - the last pa… |
| `conversion_config` | string | no |  | Conversion Config. Configure conversion via JSON. The configuration defines various page settings for individual PDF pages or ranges of pages. It provides flexibility in designing each page of the PDF, giving control over each page's size, header, footer, etc. If a page or parameter is not explicitly specified, the s… |
| `converter_version` | string | no | `"24.04"` | Converter Version. Set the converter version. Different versions may produce different output. Choose which one provides the best output for your case. One of `"24.04"`, `"20.10"`, `"18.10"`. |
| `page_watermark` | file | no |  | Page Watermark. Apply the first page of a watermark PDF to every page of the output PDF. Use this to add transparent overlays like "DRAFT" stamps, security markings, or branding elements that appear on top of content. Ideal for confidential document marking or adding protective overlays. Files are not supported; an action that needs one fails. |
| `multipage_watermark` | file | no |  | Multipage Watermark. Apply each page of a watermark PDF to the corresponding page of the output PDF. Use this for page-specific watermarks where different pages need different overlays - for example, different approval stamps per department. If the watermark has fewer pages than the output, the last watermark page is r… Files are not supported; an action that needs one fails. |
| `page_background` | file | no |  | Page Background. Apply the first page of a background PDF to every page of the output PDF. Use this to add letterheads, branded templates, or decorative backgrounds that appear behind your content. Backgrounds appear beneath content, while watermarks layer on top. Perfect for adding company letterheads to reports o… Files are not supported; an action that needs one fails. |
| `multipage_background` | file | no |  | Multipage Background. Apply each page of a background PDF to the corresponding page of the output PDF. Use this for page-specific backgrounds where each page needs a different template - for example, different letterheads for front and back pages. If the background has fewer pages than the output, the last background pa… Files are not supported; an action that needs one fails. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `convert_to_pdf_ai`

**Convert to PDF.** Converts either a public web page (URL) or an HTML string into a PDF file with Pdfcrowd. Give exactly one of URL or HTML. Optional page size, orientation, one margin applied to all sides, and header/footer HTML (use <span class="pdfcrowd-page-number"></span> and <span class="pdfcrowd-page-count"></span> for page numbers). Returns the PDF as a file reference plus page count and remaining credits. Each call is a fresh conversion that creates a new file and consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | URL. http(s) address of the page to convert. Leave empty when giving HTML. |
| `html` | string | no |  | HTML. HTML markup to convert. Leave empty when giving a URL. |
| `page_size` | string | no |  | Page Size. Defaults to A4. One of `"A3"`, `"A4"`, `"A5"`, `"Letter"`. |
| `orientation` | string | no |  | Orientation. Defaults to portrait. One of `"portrait"`, `"landscape"`. |
| `margin` | string | no |  | Margin. Margin on all four sides with a unit, e.g. 10mm. Defaults to 0.4in. |
| `header_html` | string | no |  | Header HTML. HTML shown at the top of every page. |
| `footer_html` | string | no |  | Footer HTML. HTML shown at the bottom of every page. |
| `filename` | string | no |  | File Name. Name of the PDF file. Defaults to document.pdf. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `convert_to_image`

**Convert to Image.** Renders either a public web page (URL) or an HTML string to an image (PNG, JPG or WebP) with Pdfcrowd, e.g. for previews, thumbnails or social cards. Give exactly one of URL or HTML. Width defaults to 1024 px; without a height the whole page is captured. Returns the image as a file reference. Each call is a fresh conversion that creates a new file and consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | no |  | URL. http(s) address of the page to capture. Leave empty when giving HTML. |
| `html` | string | no |  | HTML. HTML markup to render. Leave empty when giving a URL. |
| `output_format` | string | yes | `"png"` | Image Format. One of `"png"`, `"jpg"`, `"webp"`. |
| `screenshot_width` | number | no |  | Width (px). Image width in pixels, 96 to 65000. Defaults to 1024. |
| `screenshot_height` | number | no |  | Height (px). Image height in pixels. Leave empty to capture the full page height. |
| `filename` | string | no |  | File Name. Name of the image file. Defaults to screenshot. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `merge_pdfs`

**Merge PDFs.** Joins two or more PDF files into a single PDF with Pdfcrowd, keeping the order in which they are listed. Each item must be a PDF file (a file reference from an earlier step or a public URL to the file). Returns the merged PDF as a file reference plus the page count. Each call creates a new file and consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pdfs` | array | yes |  | PDF Files. The PDFs to merge, in order. At least two. Each item: { `file` }. |
| `filename` | string | no |  | File Name. Name of the merged PDF. Defaults to merged.pdf. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `edit_pdf_pages`

**Extract or Remove PDF Pages.** Builds a new PDF from one PDF file with Pdfcrowd: mode "extract" keeps only the listed pages, mode "delete" keeps every page except the listed ones. Pages are a comma-separated list of numbers or ranges, e.g. "1,3-5" or "2-" (page 2 to the end). The original file is not changed. Returns the new PDF as a file reference plus its page count. Each call consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pdf` | file | yes |  | PDF File. Files are not supported; an action that needs one fails. |
| `mode` | string | yes | `"extract"` | Mode. One of `"extract"`, `"delete"`. |
| `pages` | string | yes |  | Pages. Comma-separated pages or ranges, e.g. 1,3-5 or 2- (to the end). |
| `filename` | string | no |  | File Name. Name of the new PDF. Defaults to pages.pdf. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `pdf_to_image`

**Convert PDF to Image.** Renders the pages of a PDF file to images (PNG, JPG or WebP) with Pdfcrowd. Optionally limit to some pages ("1", "2-4", "1,3") and set the resolution in DPI (default 144; 72-96 for screen, 300 for print). If one page is rendered the output is a single image file; if several pages are rendered the output is a ZIP file with one image per page (the file name ends in .zip). Returns a file reference plus the page count. Each call consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pdf` | file | yes |  | PDF File. Files are not supported; an action that needs one fails. |
| `output_format` | string | yes | `"png"` | Image Format. One of `"png"`, `"jpg"`, `"webp"`. |
| `pages` | string | no |  | Pages. Pages to render, e.g. 1 or 2-4 or 1,3. Leave empty for all pages. |
| `dpi` | number | no |  | Resolution (DPI). Defaults to 144. Use 72-96 for screen, 300 for print. |
| `filename` | string | no |  | File Name. Name without extension (.zip when several pages). Defaults to page. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `pdf_to_text`

**Extract Text from PDF.** Extracts the text of a PDF file with Pdfcrowd and returns it directly in the text field (plus a .txt file reference). Optionally limit to some pages ("1", "2-4", "1,3"), ignore the visual layout to get text in reading order, and remove end-of-line hyphenation. Works on PDFs that contain text; scanned images give no text. Each call consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pdf` | file | yes |  | PDF File. Files are not supported; an action that needs one fails. |
| `pages` | string | no |  | Pages. Pages to extract, e.g. 1 or 2-4 or 1,3. Leave empty for all pages. |
| `no_layout` | boolean | no |  | Ignore Layout. Return text in reading order instead of keeping the page layout. |
| `remove_hyphenation` | boolean | no |  | Remove Hyphenation. Join words split by a hyphen at the end of a line. |
| `filename` | string | no |  | File Name. Name of the text file. Defaults to document.txt. |

Output fields:

- `text`: Text
- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `pdf_to_html`

**Convert PDF to HTML.** Converts a PDF file to one self-contained HTML file with Pdfcrowd (images, CSS and fonts embedded), keeping the visual layout. Optionally limit to some pages ("1", "2-4", "1,3"). Returns the HTML as a file reference plus the page count; to get plain text instead, use Extract Text from PDF. Each call consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pdf` | file | yes |  | PDF File. Files are not supported; an action that needs one fails. |
| `pages` | string | no |  | Pages. Pages to convert, e.g. 1 or 2-4 or 1,3. Leave empty for all pages. |
| `filename` | string | no |  | File Name. Name of the HTML file. Defaults to document.html. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `image_to_pdf`

**Convert Image to PDF.** Converts one image file into a PDF with Pdfcrowd. Optional page size (A3, A4, A5, Letter; Pdfcrowd default when empty), orientation, one margin for all sides (e.g. 10mm), and fit mode: "fit" scales the image to the page keeping proportions, "stretch" fills the page ignoring proportions, "default" keeps the original size. Returns the PDF as a file reference. Each call consumes Pdfcrowd credits. Needs authentication.

Kind: read, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `image` | file | yes |  | Image File. Files are not supported; an action that needs one fails. |
| `page_size` | string | no |  | Page Size. Leave empty for the Pdfcrowd default. One of `"A3"`, `"A4"`, `"A5"`, `"Letter"`. |
| `orientation` | string | no |  | Orientation. One of `"portrait"`, `"landscape"`. |
| `fit` | string | no |  | Fit. One of `"default"`, `"fit"`, `"stretch"`. |
| `margin` | string | no |  | Margin. Margin on all four sides with a unit, e.g. 10mm or 0.5in. |
| `filename` | string | no |  | File Name. Name of the PDF. Defaults to image.pdf. |

Output fields:

- `file`: File (url)
- `filename`: File Name
- `jobId`: Job ID
- `pageCount`: Page Count (number)
- `outputSize`: Output Size (filesize)
- `consumedCredits`: Consumed Credits (number)
- `remainingCredits`: Remaining Credits (number)

### `custom_api_call`

**Custom API Call.** Make a custom API call to a specific endpoint. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | object | yes |  | . An object whose fields depend on other inputs; the product shows them. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Appended to the URL as ?key=value. |
| `body_type` | string | no | `"none"` | Body Type. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `response_is_binary` | boolean | no | `false` | Response is Binary. Enable for files like PDFs, images, etc. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `followRedirects` | boolean | no | `false` | Follow redirects. Follow 3xx redirects instead of returning them as the response. |
