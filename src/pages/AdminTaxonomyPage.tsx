import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import TaxonomyFormDialog from "@/features/admin/taxonomy/components/TaxonomyFormDialog";
import TaxonomyHeader from "@/features/admin/taxonomy/components/TaxonomyHeader";
import TaxonomyTable from "@/features/admin/taxonomy/components/TaxonomyTable";
import TaxonomyToolbar from "@/features/admin/taxonomy/components/TaxonomyToolbar";
import { useAdminTaxonomy } from "@/features/admin/taxonomy/hooks/useAdminTaxonomy";

function AdminTaxonomyPage() {
  const taxonomy = useAdminTaxonomy();
  const isFetching =
    taxonomy.categoriesQuery.isFetching || taxonomy.skillsQuery.isFetching;
  const isLoading =
    taxonomy.categoriesQuery.isLoading || taxonomy.skillsQuery.isLoading;

  return (
    <section className="space-y-6">
      <TaxonomyHeader
        isFetching={isFetching}
        tab={taxonomy.tab}
        onCreate={taxonomy.setFormTarget}
        onRefresh={taxonomy.refresh}
      />
      <TaxonomyToolbar
        search={taxonomy.search}
        tab={taxonomy.tab}
        onSearchChange={taxonomy.setSearch}
        onTabChange={taxonomy.setTab}
      />
      <TaxonomyTable
        isLoading={isLoading}
        rows={taxonomy.activeRows}
        tab={taxonomy.tab}
        onDelete={taxonomy.setDeleteTarget}
        onEdit={taxonomy.setFormTarget}
      />

      {taxonomy.formTarget ? (
        <TaxonomyFormDialog
          key={`${taxonomy.formTarget.type}-${
            taxonomy.formTarget.item ? "edit" : "new"
          }-${
            taxonomy.formTarget.type === "CATEGORY"
              ? taxonomy.formTarget.item?.categoryId ?? 0
              : taxonomy.formTarget.item?.skillId ?? 0
          }`}
          isPending={taxonomy.isFormPending}
          target={taxonomy.formTarget}
          onOpenChange={(open) => {
            if (!open) taxonomy.setFormTarget(null);
          }}
          onSubmit={taxonomy.submitTaxonomyForm}
        />
      ) : null}

      <ConfirmActionDialog
        open={Boolean(taxonomy.deleteTarget)}
        onOpenChange={(open) => {
          if (!open) taxonomy.setDeleteTarget(null);
        }}
        title={`Delete ${
          taxonomy.deleteTarget?.type === "CATEGORY" ? "danh mục" : "kỹ năng"
        }?`}
        description="Thao tác này sẽ xóa mục khỏi danh sách phân loại. Nội dung hiện có vẫn có thể tham chiếu dữ liệu cũ trong lịch sử."
        confirmLabel="Xóa"
        destructive
        isPending={taxonomy.isDeletePending}
        onConfirm={taxonomy.confirmDeleteTaxonomy}
      />
    </section>
  );
}

export default AdminTaxonomyPage;
