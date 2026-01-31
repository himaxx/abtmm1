# WhatsApp Registration Links - Activity Pages

This document contains all the WhatsApp group links configured for each activity page's registration/join buttons.

## ✅ Configured Pages

### 1. **Humsafar** (Marital Life Prosperity & Family Harmony)
- **WhatsApp Link**: `https://chat.whatsapp.com/ImmZNE2q4gn5XTai6woQZF`
- **Buttons Linked**:
  - "Register Now" (Hero section - Line 102)
  - "Register Now" (Final CTA section - Line 262)
  - "Join the Webinar" (Video section - Line 227)
- **File**: `pages/Humsafar.tsx`

### 2. **Skill Up** (Craft to Career)
- **WhatsApp Link**: `https://chat.whatsapp.com/HUA70e1wZOZ4HVvD3Ldm54`
- **Buttons Linked**:
  - "Enquire Now" (Hero section - Line 100)
- **File**: `pages/SkillUp.tsx`

### 3. **Aarogyam** (Cervical Cancer Awareness)
- **WhatsApp Link**: `https://chat.whatsapp.com/Kc7mkyMFWX66vL2VfE5LSg`
- **Buttons Linked**:
  - "Book Free Test" (Hero section - with WhatsApp icon)
  - "Join the Movement" (Impact section)
- **File**: `pages/Aarogyam.tsx`

### 4. **Ankuram** (Garbh Shishu Sanskar)
- **WhatsApp Link**: `https://chat.whatsapp.com/LQiEeemGIf43wYEfzRKabq?mode=wwt`
- **Buttons Linked**:
  - "Join WhatsApp Group" (Hero section - Line 50, with WhatsApp icon)
- **File**: `pages/Ankuram.tsx`

---

## 📋 Pages That May Need WhatsApp Links

The following pages have registration/join buttons but currently link to `/contact` or are non-functional buttons. You may want to provide WhatsApp links for these:

### 5. **Upanishad** (Kanya Mandal Initiative)
- **Current Link**: `/contact` (Contact page)
- **Button**: "Join the Kanya Mandal" (Line 52)
- **File**: `pages/Upanishad.tsx`
- **Status**: ⚠️ Needs WhatsApp link

### 6. **Baghban** (Elder Care)
- **Current**: Button without link
- **Button**: "Join Initiative" (Line 35)
- **File**: `pages/Baghban.tsx`
- **Status**: ⚠️ Needs WhatsApp link

### 7. **Prabuddha** (Women's Club)
- **Current**: Button without link
- **Button**: "Join the Club" (Line 34)
- **File**: `pages/Prabuddha.tsx`
- **Status**: ⚠️ Needs WhatsApp link

### 8. **GlobalConnect**
- **Current**: Button without link
- **Button**: "Join our Global Network" (Line 28)
- **File**: `pages/GlobalConnect.tsx`
- **Status**: ⚠️ Needs WhatsApp link

### 9. **SEP** (Shiksha Evam Prashikshan)
- **File**: `pages/SEP.tsx`
- **Status**: ⚠️ May need WhatsApp link for registration

### 10. **Other Activity Pages**
The following pages may also benefit from WhatsApp registration links:
- Niramay
- Kaamdhenu
- JainScholar
- Samvaad
- SakshamNaari
- Rachna
- Parvarish
- And other activity pages

---

## 🔧 How to Add WhatsApp Links

To add a WhatsApp link to any button, follow this pattern:

```tsx
<a
    href="https://chat.whatsapp.com/YOUR_GROUP_LINK_HERE"
    target="_blank"
    rel="noopener noreferrer"
    className="[existing button classes]"
>
    Button Text
</a>
```

### With WhatsApp Icon:
```tsx
<a
    href="https://chat.whatsapp.com/YOUR_GROUP_LINK_HERE"
    target="_blank"
    rel="noopener noreferrer"
    className="[existing button classes] inline-flex items-center gap-3"
>
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
    Button Text
</a>
```

---

## 📝 Notes

1. All WhatsApp links open in a new tab (`target="_blank"`)
2. Security best practice: Always include `rel="noopener noreferrer"`
3. The WhatsApp icon SVG is the official WhatsApp logo path
4. Some pages may need multiple buttons linked to the same WhatsApp group
5. Make sure to test all links after deployment

---

**Last Updated**: January 20, 2026
**Updated By**: Antigravity AI Assistant
