"use client";
import { useState } from "react";
import Image from "next/image";
import { Plus, Edit2, Eye, Trash2, Clock, Search, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { BLOG_POSTS } from "@/lib/demo-data";
import { getTimeAgo } from "@/lib/utils";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState(BLOG_POSTS);
  const [search, setSearch] = useState("");

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const publishedCount = posts.filter((p) => p.published).length;

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#0A0A0A]">Blog</h1>
          <p className="text-[#6B7280] mt-1">
            {publishedCount} published · {posts.length - publishedCount} draft
          </p>
        </div>
        <Button size="md" icon={<Plus className="w-4 h-4" />}>New Post</Button>
      </div>

      {/* Search */}
      <div className="mb-6 max-w-md">
        <Input
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search className="w-4 h-4" />}
        />
      </div>

      <div className="space-y-3">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl p-5 border border-black/6 flex gap-5 group hover:border-[rgba(255,107,53,0.2)] hover:shadow-sm transition-all shadow-sm"
          >
            <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-[#F3F2F0] shrink-0">
              <Image src={post.cover_image} alt={post.title} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-base font-bold text-[#0A0A0A] line-clamp-2 leading-snug">{post.title}</h3>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={post.published ? "success" : "warning"} size="sm">
                    {post.published ? "Published" : "Draft"}
                  </Badge>
                  {post.featured && <Badge variant="primary" size="sm">Featured</Badge>}
                </div>
              </div>
              <p className="text-sm text-[#6B7280] line-clamp-2 mb-3 leading-relaxed">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[#9CA3AF]">
                <span className="font-medium text-[#6B7280]">{post.author.name}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.read_time}min read</span>
                <span>{getTimeAgo(post.created_at)}</span>
                <span className="px-2 py-0.5 bg-black/5 rounded-md text-[#6B7280] font-medium">{post.category}</span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={() => window.open(`/blog/${post.slug}`, "_blank")}
                className="p-2 text-[#9CA3AF] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all"
                title="View post"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#9CA3AF] hover:text-[#0A0A0A] hover:bg-black/5 rounded-lg transition-all" title="Edit">
                <Edit2 className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-black/6 py-16 text-center">
            <p className="text-[#6B7280] text-sm">No posts found for &quot;{search}&quot;</p>
          </div>
        )}

        {/* New post CTA */}
        <button className="w-full p-4 border-2 border-dashed border-black/10 rounded-2xl text-sm font-medium text-[#6B7280] hover:text-[#FF6B35] hover:border-[rgba(255,107,53,0.3)] hover:bg-[rgba(255,107,53,0.02)] transition-all flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> Write a new post
        </button>
      </div>
    </div>
  );
}
