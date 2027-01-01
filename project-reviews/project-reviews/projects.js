const PROJECTS = [
  {
    "id": "01",
    "slug": "newswave",
    "name": "NewsWave News Portal",
    "category": "Web Development",
    "summary": "A PHP-based news portal with public browsing and an administrator workflow.",
    "problem": "Readers need a clear place to browse recent stories, while an editor should be able to publish and maintain posts without editing source files.",
    "method": "Responsive public pages, title search, category filtering, full article details, and a session-based admin area for adding, editing and deleting posts.",
    "stack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Core PHP",
      "PHP Sessions",
      "JSON"
    ],
    "evidence": "The CV describes the planned pages and admin workflow. The project is a course project and is not described as deployed or security-audited.",
    "result": "Public news browsing and administrative CRUD workflow are documented in the project description.",
    "limits": "No database, automated tests or public deployment are reported. Login and upload handling need further security testing.",
    "next": "Add automated tests, validate and safely store uploads, review authentication/session handling, and deploy after security checks.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/01_newswave",
    "images": [
      "newswave/cv-evidence-1.jpg"
    ]
  },
  {
    "id": "02",
    "slug": "study-planner",
    "name": "Study Planner",
    "category": "Web Development",
    "summary": "A browser-based task planner for keeping study activities visible.",
    "problem": "Classes, practice and projects can be difficult to track consistently.",
    "method": "A user enters a task, adds it to a list, stores it in the browser and redraws the task view.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "DOM",
      "Browser Storage"
    ],
    "evidence": "The CV includes a workflow diagram and before/after screenshots showing an empty planner and a list with three tasks, one marked complete.",
    "result": "The sample output shows three tasks, with one completed.",
    "limits": "Data stays in one browser. Cross-device sync and account-based storage are not included.",
    "next": "Add task editing, date sorting, accessible keyboard controls and a clear empty-state design.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/02_study_planner",
    "images": [
      "study-planner/cv-evidence-1.jpg"
    ]
  },
  {
    "id": "03",
    "slug": "image-processing",
    "name": "Image Processing Toolkit",
    "category": "Computer Vision",
    "summary": "A classical image-processing pipeline that demonstrates grayscale conversion, smoothing, edge detection and thresholding.",
    "problem": "Colour, noise and texture can make boundaries harder to inspect in a raw image.",
    "method": "Convert to grayscale, apply a 5×5 Gaussian blur, run Canny with thresholds 50 and 150, and apply Otsu thresholding.",
    "stack": [
      "Python",
      "OpenCV",
      "NumPy"
    ],
    "evidence": "The CV shows the coffee-cup input, grayscale and blurred stages, edge map and Otsu mask.",
    "result": "The cup rim and saucer edges are visible. The wooden table also creates many edges, and the threshold mixes table highlights with the cup. This is a visual check, not a benchmark.",
    "limits": "Fixed blur and Canny settings; uneven lighting weakens a single global threshold.",
    "next": "Add adaptive thresholding, parameter controls and tests across multiple lighting conditions.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/03_toolkit",
    "images": [
      "image-processing/cv-evidence-1.jpg",
      "image-processing/cv-evidence-2.jpg"
    ]
  },
  {
    "id": "04",
    "slug": "leaf-analyzer",
    "name": "Leaf Colour Analyzer",
    "category": "Computer Vision · Agriculture",
    "summary": "An HSV colour-range baseline that measures the share of image pixels selected as green.",
    "problem": "Visual estimation of plant cover can vary between observers.",
    "method": "Convert BGR to HSV, select pixels in a defined green range, create a binary mask, tint selected pixels and count their share.",
    "stack": [
      "Python",
      "OpenCV",
      "HSV",
      "NumPy"
    ],
    "evidence": "The CV includes the flower image, a blue-tinted overlay and a binary selection mask.",
    "result": "The sample reports approximately 16.6% green pixels in the full image. This is foreground/colour share, not accuracy and not a leaf-health score.",
    "limits": "Background foliage, shadows and lighting affect the measurement. It does not detect plant disease.",
    "next": "Test real leaf images under controlled conditions and evaluate against labelled masks before comparing with a learned segmentation model.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/04_leaf",
    "images": [
      "leaf-analyzer/cv-evidence-1.jpg"
    ]
  },
  {
    "id": "05",
    "slug": "roi-segmentation",
    "name": "Region-of-Interest Segmentation",
    "category": "Computer Vision · Medical Imaging",
    "summary": "A classical contour-based baseline for outlining bright regions in an MRI sample slice.",
    "problem": "Manual region outlining takes time, while brightness alone does not describe anatomy.",
    "method": "Apply Gaussian blur, Otsu thresholding, morphological opening and external contour tracing.",
    "stack": [
      "Python",
      "OpenCV",
      "NumPy",
      "Morphology",
      "Contours"
    ],
    "evidence": "The CV shows an MRI sample slice, the generated mask and the automatically traced outlines.",
    "result": "The program reports 17 outlines. The brain boundary is followed in places, but skull base and soft tissue are also outlined.",
    "limits": "There is no expert reference mask, so Dice or IoU cannot be computed. This is a learning baseline and is not suitable for diagnosis.",
    "next": "Use a properly licensed dataset with expert annotations, then evaluate a U-Net baseline using Dice and IoU.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/05_roi",
    "images": [
      "roi-segmentation/cv-evidence-1.jpg",
      "roi-segmentation/cv-evidence-2.jpg"
    ]
  },
  {
    "id": "06",
    "slug": "defect-detection",
    "name": "Surface Defect Detection",
    "category": "Computer Vision · Industrial Inspection",
    "summary": "A training-free background-subtraction experiment that highlights regions differing from a blurred background estimate.",
    "problem": "Manual surface inspection can be repetitive and inconsistent.",
    "method": "Estimate background with a wide Gaussian blur, subtract it, threshold the difference, close small gaps and draw boxes around sufficiently large regions.",
    "stack": [
      "Python",
      "OpenCV",
      "NumPy",
      "Gaussian Blur",
      "Contours"
    ],
    "evidence": "The CV shows the original coin image, detected boxes, difference image and cleaned mask.",
    "result": "Two regions were boxed, but the mask merged almost all coins into one large region. The CV explicitly records this as a poor result on a textured sample.",
    "limits": "Sensitive to texture, threshold choice and defect size. The sample is a coin photo, not a real defect dataset.",
    "next": "Evaluate on a labelled surface-inspection dataset, tune on validation samples and report precision and recall.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/06_defect",
    "images": [
      "defect-detection/cv-evidence-1.jpg",
      "defect-detection/cv-evidence-2.jpg"
    ]
  },
  {
    "id": "07",
    "slug": "face-detection",
    "name": "Face Detection",
    "category": "Computer Vision",
    "summary": "A Haar-cascade learning project that locates face candidates without identifying people.",
    "problem": "Camera applications often need to locate face regions before later processing.",
    "method": "Load a cascade model, convert the image or frame to grayscale, scan at multiple scales and draw candidate boxes.",
    "stack": [
      "Python",
      "OpenCV",
      "Haar Cascade"
    ],
    "evidence": "The CV shows a frontal portrait and a face box. Its caption notes that the displayed figure was produced with a related LBP cascade, not the Haar script.",
    "result": "One face region is shown in the frontal demo image. One image does not establish general accuracy.",
    "limits": "Side views, poor lighting and occlusion can cause misses. The CV says the Haar script was not run for that document.",
    "next": "Run the Haar implementation on consented test images and compare across lighting and pose conditions.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/07_face",
    "images": [
      "face-detection/cv-evidence-1.jpg",
      "face-detection/cv-evidence-2.jpg"
    ]
  },
  {
    "id": "08",
    "slug": "feature-matching",
    "name": "Multi-View Feature Matching",
    "category": "Computer Vision · 3D Foundations",
    "summary": "An ORB feature-matching experiment that finds corresponding visual points in two views.",
    "problem": "Multi-view 3D reconstruction depends on finding reliable point correspondences between images.",
    "method": "Detect up to 1,000 ORB keypoints, compute binary descriptors, match with Hamming distance and cross-check, then display the 40 closest matches.",
    "stack": [
      "Python",
      "OpenCV",
      "ORB",
      "Brute-Force Matcher"
    ],
    "evidence": "The CV shows the two-view input pair, detected keypoints and visualised feature matches.",
    "result": "The program reports 449 cross-checked matches. A match count alone does not prove correspondence correctness.",
    "limits": "Repeated patterns and plain walls are difficult. Geometric verification, camera pose and depth are not computed yet.",
    "next": "Add RANSAC verification, camera calibration, triangulation and a point-cloud reconstruction.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/08_matching",
    "images": [
      "feature-matching/cv-evidence-1.jpg",
      "feature-matching/cv-evidence-2.jpg"
    ]
  },
  {
    "id": "09",
    "slug": "two-domain",
    "name": "Two-Domain Thresholding Pipeline",
    "category": "Computer Vision · Comparative Analysis",
    "summary": "Applies the same Otsu thresholding procedure to medical and plant images to inspect how a simple baseline behaves across domains.",
    "problem": "A method that appears useful in one image domain may behave differently in another.",
    "method": "Convert each image to grayscale, apply Otsu thresholding without manual tuning, calculate foreground share and save masks plus JSON results.",
    "stack": [
      "Python",
      "OpenCV",
      "NumPy",
      "JSON",
      "Otsu Thresholding"
    ],
    "evidence": "The CV shows medical and plant inputs, grayscale versions and threshold masks.",
    "result": "Foreground share: medical/retina 76.4%; plant/flower 21.27%. The retina mask mainly separates the circular camera field from the black border and misses vessels.",
    "limits": "Foreground share is not accuracy. No ground-truth masks are available, so the domains cannot be compared by segmentation accuracy.",
    "next": "Add labelled masks and compare Otsu with a U-Net baseline using Dice and IoU.",
    "source": "https://github.com/codewithmithun/computer-vision-portfolio/tree/main/09_pipeline",
    "images": [
      "two-domain/cv-evidence-1.jpg",
      "two-domain/cv-evidence-2.jpg"
    ]
  }
];
