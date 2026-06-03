'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import LinkExtension from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import {
  BlogPost,
  getAllBlogs,
  createBlog,
  updateBlog,
  togglePublish,
  deleteBlog,
} from '@/lib/firebaseBlogs';

/* ─────────────────────── helpers ─────────────────────── */

const generateSlug = (title: string) =>
  title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');

const emptyForm = (): Omit<BlogPost, 'id'> => ({
  title: '',
  slug: '',
  summary: '',
  content: '',
  image: '',
  author: 'Lawn Care Services',
  createdAt: new Date().toISOString(),
  published: false,
});

/* ─────────────────────── Toolbar ─────────────────────── */

const ToolbarBtn: React.FC<{
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}> = ({ onClick, active, disabled, title, children }) => (
  <button
    type="button"
    onMouseDown={(e) => { e.preventDefault(); onClick(); }}
    disabled={disabled}
    title={title}
    className={`p-1.5 rounded text-sm transition-colors select-none ${
      active ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    } disabled:opacity-30 disabled:cursor-not-allowed`}
  >
    {children}
  </button>
);

const Divider = () => <div className="w-px h-5 bg-gray-200 mx-0.5 self-center" />;

const EditorToolbar: React.FC<{ editor: ReturnType<typeof useEditor> }> = ({ editor }) => {
  if (!editor) return null;
  const setLink = () => {
    const prev = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL', prev || 'https://');
    if (url === null) return;
    if (url === '') { editor.chain().focus().extendMarkRange('link').unsetLink().run(); return; }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };
  return (
    <div className="flex flex-wrap items-center gap-0.5 p-2 border-b border-gray-200 bg-gray-50 rounded-t-lg">
      <ToolbarBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 2.636-6.364L3 7"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 7v6h-6"/><path d="M21 13a9 9 0 1 1-2.636-6.364L21 7"/></svg>
      </ToolbarBtn>
      <Divider />
      <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })} title="Heading 1"><span className="font-bold text-xs">H1</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Heading 2"><span className="font-bold text-xs">H2</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Heading 3"><span className="font-bold text-xs">H3</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setParagraph().run()} active={editor.isActive('paragraph')} title="Paragraph"><span className="text-xs font-medium">¶</span></ToolbarBtn>
      <Divider />
      <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold"><span className="font-bold text-xs">B</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic"><span className="italic text-xs">I</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline"><span className="underline text-xs">U</span></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Strikethrough"><span className="line-through text-xs">S</span></ToolbarBtn>
      <Divider />
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align Left">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align Center">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align Right">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="7" y2="18"/></svg>
      </ToolbarBtn>
      <Divider />
      <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet List">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Ordered List">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Blockquote">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.748-9.57 8.983-10.609l.995 2.151c-2.51.88-3.995 3.356-3.995 5.849h3v10h-8.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 8.983-10.609l.995 2.151c-2.51.88-3.995 3.356-3.995 5.849h3v10h-8.983z"/></svg>
      </ToolbarBtn>
      <Divider />
      <ToolbarBtn onClick={setLink} active={editor.isActive('link')} title="Insert Link">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal Rule">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </ToolbarBtn>
    </div>
  );
};

/* ─────────────────────── Image Uploader ─────────────────────── */

interface ImageUploaderProps {
  currentUrl: string;
  onChange: (url: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ currentUrl, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(currentUrl);
  const [urlMode, setUrlMode] = useState(false);

  // Sync external URL (e.g. when editing an existing post)
  useEffect(() => { setPreviewUrl(currentUrl); }, [currentUrl]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.');
      return;
    }
    // Validate size (max 5 MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image must be smaller than 5 MB.');
      return;
    }

    setUploadError(null);
    setUploadProgress(0);

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    try {
      // Use uploadBytes (simple, non-resumable) — avoids CORS issues with resumable uploads
      const filename = `blogs/${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
      const storageRef = ref(storage, filename);

      setUploadProgress(30); // Show activity while uploading
      const snapshot = await uploadBytes(storageRef, file);
      setUploadProgress(90);

      const downloadUrl = await getDownloadURL(snapshot.ref);
      setPreviewUrl(downloadUrl);
      onChange(downloadUrl);
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(null), 800);
      URL.revokeObjectURL(objectUrl);
    } catch (error: any) {
      console.error('Upload error code:', error?.code);
      console.error('Upload error message:', error?.message);
      console.error('Full error:', error);

      // Give a specific error based on Firebase error code
      let msg = 'Upload failed.';
      if (error?.code === 'storage/unauthorized') {
        msg = 'Permission denied. Update Firebase Storage rules to allow writes.';
      } else if (error?.code === 'storage/canceled') {
        msg = 'Upload was cancelled.';
      } else if (error?.code === 'storage/unknown') {
        msg = 'Network error. Check your internet connection.';
      } else if (error?.message) {
        msg = `Upload failed: ${error.message}`;
      }

      setUploadError(msg);
      setUploadProgress(null);
    }
  };

  const handleRemove = () => {
    setPreviewUrl('');
    onChange('');
    setUploadProgress(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Cover Image
        <span className="ml-1 text-xs text-gray-400 font-normal">(optional)</span>
      </label>

      {/* Tab switcher */}
      <div className="flex gap-1 mb-2">
        <button type="button" onClick={() => setUrlMode(false)}
          className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${!urlMode ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Upload File
        </button>
        <button type="button" onClick={() => setUrlMode(true)}
          className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${urlMode ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Paste URL
        </button>
      </div>

      {urlMode ? (
        /* URL input */
        <input
          type="url"
          value={currentUrl}
          onChange={(e) => { onChange(e.target.value); setPreviewUrl(e.target.value); }}
          placeholder="https://example.com/image.jpg"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
        />
      ) : (
        /* Drop zone / file picker */
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="blog-image-upload"
          />

          {previewUrl ? (
            /* Preview with replace/remove */
            <div className="relative rounded-xl overflow-hidden border border-gray-200 h-48 bg-gray-50 group">
              <img
                src={previewUrl}
                alt="Cover preview"
                className="w-full h-full object-cover"
                onError={() => setPreviewUrl('')}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <label htmlFor="blog-image-upload"
                  className="cursor-pointer px-4 py-2 bg-white text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                  Replace
                </label>
                <button type="button" onClick={handleRemove}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                  Remove
                </button>
              </div>

              {/* Upload progress overlay */}
              {uploadProgress !== null && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                  <div className="w-48 bg-gray-700 rounded-full h-2 mb-2">
                    <div
                      className="bg-purple-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-white text-sm font-medium">Uploading… {uploadProgress}%</p>
                </div>
              )}
            </div>
          ) : (
            /* Empty drop zone */
            <label
              htmlFor="blog-image-upload"
              className="flex flex-col items-center justify-center h-36 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-colors"
            >
              <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm font-medium text-gray-600">Click to upload image</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, WebP — max 5 MB</p>
            </label>
          )}

          {uploadError && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
              {uploadError}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

/* ─────────────────────── Main Component ─────────────────────── */

type View = 'list' | 'form';

const Blogs: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [view, setView] = useState<View>('list');
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<Omit<BlogPost, 'id'>>(emptyForm());
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      LinkExtension.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Write your blog post content here…' }),
    ],
    content: '',
    onUpdate: ({ editor }) => {
      setForm((f) => ({ ...f, content: editor.getHTML() }));
    },
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none min-h-[280px] px-4 py-3 text-gray-700 leading-relaxed',
      },
    },
  });

  /* ── data ── */
  const loadBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllBlogs();
      setBlogs(data);
    } catch {
      showMessage('error', 'Failed to load blog posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadBlogs(); }, [loadBlogs]);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  /* ── publish toggle ── */
  const handleTogglePublish = async (blog: BlogPost) => {
    if (!blog.id) return;
    setTogglingId(blog.id);
    try {
      const next = !blog.published;
      await togglePublish(blog.id, next);
      setBlogs((prev) => prev.map((b) => b.id === blog.id ? { ...b, published: next } : b));
      showMessage('success', next ? `"${blog.title}" is now published` : `"${blog.title}" moved to draft`);
    } catch {
      showMessage('error', 'Failed to update publish status');
    } finally {
      setTogglingId(null);
    }
  };

  /* ── form helpers ── */
  const openCreate = () => {
    setEditingBlog(null);
    const f = emptyForm();
    setForm(f);
    editor?.commands.setContent('');
    setView('form');
  };

  const openEdit = (blog: BlogPost) => {
    setEditingBlog(blog);
    setForm({
      title: blog.title, slug: blog.slug, summary: blog.summary,
      content: blog.content, image: blog.image, author: blog.author,
      createdAt: blog.createdAt, published: blog.published,
    });
    editor?.commands.setContent(blog.content || '');
    setView('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.slug || !form.summary || !form.content || form.content === '<p></p>') {
      showMessage('error', 'Please fill in all required fields (title, slug, summary, content).');
      return;
    }
    setSaving(true);
    try {
      if (editingBlog?.id) {
        await updateBlog(editingBlog.id, form);
        showMessage('success', 'Blog post updated successfully!');
      } else {
        await createBlog({ ...form, createdAt: new Date().toISOString() });
        showMessage('success', 'Blog post created successfully!');
      }
      await loadBlogs();
      setView('list');
    } catch {
      showMessage('error', 'Failed to save blog post');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      showMessage('success', 'Blog post deleted.');
    } catch {
      showMessage('error', 'Failed to delete blog post');
    } finally {
      setDeleting(null);
      setDeleteConfirm(null);
    }
  };

  /* ─────────────────────── render ─────────────────────── */

  if (loading) {
    return (
      <div className="min-h-[300px] flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading blog posts…</p>
        </div>
      </div>
    );
  }

  const published = blogs.filter((b) => b.published);
  const drafts = blogs.filter((b) => !b.published);

  return (
    <div className="w-full">
      <style>{`
        .ProseMirror p.is-editor-empty:first-child::before { content: attr(data-placeholder); color: #9ca3af; pointer-events: none; height: 0; float: left; }
        .ProseMirror h1 { font-size: 1.875rem; font-weight: 700; margin: 1em 0 0.5em; }
        .ProseMirror h2 { font-size: 1.5rem; font-weight: 700; margin: 1em 0 0.5em; }
        .ProseMirror h3 { font-size: 1.25rem; font-weight: 600; margin: 0.75em 0 0.4em; }
        .ProseMirror ul { list-style: disc; padding-left: 1.5em; margin: 0.75em 0; }
        .ProseMirror ol { list-style: decimal; padding-left: 1.5em; margin: 0.75em 0; }
        .ProseMirror li { margin: 0.25em 0; }
        .ProseMirror blockquote { border-left: 4px solid #9333ea; padding-left: 1em; color: #6b7280; font-style: italic; margin: 1em 0; }
        .ProseMirror code { background: #f3f4f6; padding: 0.1em 0.3em; border-radius: 0.25rem; font-size: 0.875em; font-family: monospace; }
        .ProseMirror pre { background: #1f2937; color: #f9fafb; padding: 1em; border-radius: 0.5rem; overflow-x: auto; margin: 1em 0; }
        .ProseMirror pre code { background: none; color: inherit; }
        .ProseMirror hr { border: none; border-top: 2px solid #e5e7eb; margin: 1.5em 0; }
        .ProseMirror a { color: #16a34a; text-decoration: underline; }
        .ProseMirror p { margin: 0.4em 0; }
      `}</style>

      {message && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${
          message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {message.type === 'success' ? '✓ ' : '✕ '}{message.text}
        </div>
      )}

      <div className="w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            {view === 'list' ? (
              <>
                <h1 className="text-2xl font-bold text-gray-800">Blog Posts</h1>
                <p className="text-gray-500 text-sm mt-0.5">
                  <span className="text-green-600 font-semibold">{published.length} published</span>
                  <span className="mx-1.5 text-gray-300">·</span>
                  <span className="text-yellow-600 font-semibold">{drafts.length} draft{drafts.length !== 1 ? 's' : ''}</span>
                </p>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-gray-800">{editingBlog ? 'Edit Blog Post' : 'New Blog Post'}</h1>
                <p className="text-gray-500 text-sm mt-0.5">{editingBlog ? `Editing: ${editingBlog.title}` : 'Fill in the details below'}</p>
              </>
            )}
          </div>
          <div className="flex gap-2">
            {view === 'list' ? (
              <>
                <button onClick={loadBlogs} className="flex items-center gap-1.5 px-3 py-2 text-sm bg-white border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Refresh
                </button>
                <button onClick={openCreate} className="flex items-center gap-1.5 px-4 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  New Post
                </button>
              </>
            ) : (
              <button onClick={() => setView('list')} className="flex items-center gap-1.5 px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                ← Back to Posts
              </button>
            )}
          </div>
        </div>

        {/* ── LIST VIEW ── */}
        {view === 'list' && (
          blogs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No blog posts yet</h3>
              <p className="text-gray-500 text-sm mb-6">Create your first post to get started.</p>
              <button onClick={openCreate} className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium text-sm">Create First Post</button>
            </div>
          ) : (
            <div className="space-y-3">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-4 flex gap-4 items-start">
                  {blog.image ? (
                    <img src={blog.image} alt={blog.title} className="w-20 h-20 object-cover rounded-lg flex-shrink-0 border border-gray-100"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  ) : (
                    <div className="w-20 h-20 bg-purple-50 rounded-lg flex-shrink-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <h3 className="font-semibold text-gray-800 truncate">{blog.title}</h3>
                          {blog.published ? (
                            <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />Published
                            </span>
                          ) : (
                            <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />Draft
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-purple-600 font-mono">/{blog.slug}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0 flex-wrap justify-end">
                        <button onClick={() => handleTogglePublish(blog)} disabled={togglingId === blog.id}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors disabled:opacity-50 ${blog.published ? 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}>
                          {togglingId === blog.id ? '…' : blog.published ? '⊘ Unpublish' : '↑ Publish'}
                        </button>
                        <button onClick={() => openEdit(blog)} className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">Edit</button>
                        {deleteConfirm === blog.id ? (
                          <div className="flex gap-1">
                            <button onClick={() => handleDelete(blog.id!)} disabled={deleting === blog.id}
                              className="px-3 py-1.5 text-xs font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50">
                              {deleting === blog.id ? '…' : 'Confirm'}
                            </button>
                            <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">Cancel</button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(blog.id!)} className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">Delete</button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{blog.summary}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span>By {blog.author}</span><span>·</span>
                      <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* ── FORM VIEW ── */}
        {view === 'form' && (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
              <input type="text" value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: editingBlog ? f.slug : generateSlug(e.target.value) }))}
                placeholder="My Amazing Blog Post"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
            </div>

            {/* Slug */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Slug <span className="text-red-500">*</span>
                <span className="ml-1 text-xs text-gray-400 font-normal">(auto-generated from title)</span>
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-purple-400 focus-within:border-transparent transition">
                <span className="px-3 py-2.5 bg-gray-50 text-gray-400 text-sm border-r border-gray-300 select-none">/blog/</span>
                <input type="text" value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: generateSlug(e.target.value) }))}
                  placeholder="my-amazing-blog-post"
                  className="flex-1 px-3 py-2.5 text-sm font-mono focus:outline-none" />
              </div>
            </div>

            {/* Summary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Summary <span className="text-red-500">*</span>
                <span className="ml-1 text-xs text-gray-400 font-normal">(shown on blog listing page)</span>
              </label>
              <textarea value={form.summary} onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
                rows={3} placeholder="A brief description…"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition resize-none" />
            </div>

            {/* Rich text content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content <span className="text-red-500">*</span></label>
              <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-purple-400 focus-within:border-transparent transition">
                <EditorToolbar editor={editor} />
                <EditorContent editor={editor} />
              </div>
            </div>

            {/* Author */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
              <input type="text" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                placeholder="Lawn Care Services"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
            </div>

            {/* Image uploader */}
            <ImageUploader
              currentUrl={form.image}
              onChange={(url) => setForm((f) => ({ ...f, image: url }))}
            />

            {/* Publish toggle */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <button type="button"
                onClick={() => setForm((f) => ({ ...f, published: !f.published }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 ${form.published ? 'bg-green-500' : 'bg-gray-300'}`}>
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${form.published ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <div>
                <p className="text-sm font-medium text-gray-700">{form.published ? '🟢 Published' : '🟡 Draft'}</p>
                <p className="text-xs text-gray-500">{form.published ? 'Visible to visitors on the public site' : 'Hidden from the public site until published'}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
              <button type="button" onClick={() => setView('list')}
                className="px-5 py-2.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm">
                {saving && <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>}
                {saving ? 'Saving…' : editingBlog ? 'Update Post' : 'Save Post'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Blogs;
