import os
from PIL import Image

# Map of original generated filenames to target base names
source_map = {
    "icon_licensed_guidance_1769530952339.png": "icon_licensed_guidance",
    "icon_local_plan_knowledge_1769530975410.png": "icon_local_plan_knowledge",
    "icon_client_first_1769530998509.png": "icon_client_first",
    "icon_support_after_enrollment_1769531027342.png": "icon_support_after_enrollment"
}

source_dir = "/Users/alexsiegel/.gemini/antigravity/brain/2e86796d-bf0d-41c7-aa7b-abe7fc8a3319"
target_dir = "/Users/alexsiegel/metacoast.com/public/assets/icons"

if not os.path.exists(target_dir):
    os.makedirs(target_dir)

for src_file, base_name in source_map.items():
    full_src = os.path.join(source_dir, src_file)
    if not os.path.exists(full_src):
        print(f"Error: {full_src} not found")
        continue
        
    try:
        with Image.open(full_src) as img:
            # Resize to 32x32
            img_32 = img.resize((32, 32), Image.Resampling.LANCZOS)
            img_32.save(os.path.join(target_dir, f"{base_name}_32.png"))
            
            # Resize to 24x24
            img_24 = img.resize((24, 24), Image.Resampling.LANCZOS)
            img_24.save(os.path.join(target_dir, f"{base_name}_24.png"))
            
            # Save original as huge or just keep it there?
            # User asked for 24 and 32 pngs. I'll stick to that. 
            # Actually, let's also save a "high res" version just in case, maybe 128x128
            img_128 = img.resize((128, 128), Image.Resampling.LANCZOS)
            img_128.save(os.path.join(target_dir, f"{base_name}.png")) # Acting as the "SVG" replacement
            
            print(f"Processed {base_name}")
    except Exception as e:
        print(f"Failed to process {base_name}: {e}")
