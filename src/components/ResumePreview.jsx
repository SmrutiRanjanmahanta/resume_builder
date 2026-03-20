import TemplateOne from './TemplateOne.jsx'
import TemplateTwo from './TemplateTwo.jsx'
import TemplateThree from './TemplateThree.jsx'
import TemplateFour from './TemplateFour.jsx'

export default function ResumePreview({ data }) {
  const Template =
    data.template === 'two'
      ? TemplateTwo
      : data.template === 'three'
        ? TemplateThree
        : data.template === 'four'
          ? TemplateFour
          : TemplateOne

  return (
    <div className="print-page glass rounded-3xl p-4 sm:p-6">
      <div className="resume-sheet mx-auto w-full max-w-[820px] rounded-2xl bg-white p-6 text-slate-900 shadow-sm dark:bg-[#0E1324] dark:text-slate-100">
        <Template data={data} />
      </div>
    </div>
  )
}
