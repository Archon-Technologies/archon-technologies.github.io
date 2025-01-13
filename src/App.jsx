import { Alert32Regular, Apps32Regular, AppsList24Regular, ContractUpRight32Regular, Door28Regular, Key32Regular, LockClosed32Regular, PeopleTeam32Regular, PlugConnected32Regular, Sparkle32Regular } from "@fluentui/react-icons"
import Arch from "./assets/arch.svg"
import Capitol from "./assets/capitol-render.png"
import Icon from "./assets/icon.svg"
import WordmarkBlack from "./assets/wordmark-black.svg"
import Wordmark from "./assets/wordmark.svg"
import Button from "./Button"
import ProductChip from "./ProductChip"

const NOTION_URL = "https://archontechnologies.notion.site/17a00c5fa47f80a7aee0c10e961f30dd";


function App() {

  return (
    <>
      <div className="max-w-[1200px] mx-auto p-10 w-screen">
        <section className="flex items-center md:h-[500px] h-[400px] justify-between relative">
          <div className="space-y-6">
            <img src={WordmarkBlack} className="h-14" />
            <p className="font-bold text-6xl">Sell your software<br className="md:block hidden" /> to government</p>
            <Button className={"mt-2"} url={NOTION_URL}>Get started on our platform</Button>
          </div>
          <div className="absolute -z-10 md:-right-24 -right-[200px] md:top-0 top-16 h-full flex items-center">
            <img src={Capitol} className="aspect-auto md:h-[450px] h-[300px] md:opacity-100 opacity-40 object-contain" />
          </div>
        </section>
      </div>
      <section className="flex items-center flex-col bg-black text-white">
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
          <p className="text-5xl font-bold">Shorten the FedRAMP Timeline.</p>
        </div>
        <div className="w-screen relative py-10">
          <div className="absolute top-1/2 w-full h-[1px] bg-white flex flex-col items-center justify-center md:pr-0 pr-10">
            <div className="md:max-w-[1200px] max-w-[360px] px-10 mb-0 w-screen flex">
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Plan and Integrate</p>
              </div>
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Begin your Audit</p>
              </div>
              <div className="w-[33%] shrink-0">
                <p className="md:text-2xl text-lg font-bold">Send to FedRAMP</p>
              </div>
              <div className="w-[33%] shrink-0 relative h-min self-end md:-left-10">
                <p className="md:text-2xl text-lg font-bold">ATO</p>
              </div>
            </div>
            <div className="md:max-w-[1200px] max-w-[360px] px-10 w-screen flex justify-between absolute">
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10"></div>
              <div className="w-4 h-4 bg-white rounded-full z-10 relative md:-left-10"></div>
            </div>
            <div className="md:max-w-[1200px] max-w-[360px] px-10 py-2 w-screen flex mt-5">
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 line-through -mb-1">3-12 months</p>
                <div className="flex items-center justify-center space-x-1 ">
                  <img src={Icon} className="aspect-square h-3 content-baseline archon-icon-shadow-white" />
                  <p className="text-center font-bold text-shadow-white">1 week</p>
                </div>
              </div>
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 line-through -mb-1">4-6 months</p>
                <div className="flex items-center justify-center space-x-1 ">
                  <img src={Icon} className="aspect-square h-3 content-baseline archon-icon-shadow-white" />
                  <p className="text-center font-bold text-shadow-white">2 months</p>
                </div>
              </div>
              <div className="w-1/3">
                <p className="text-center font-bold text-gray-500 ">5 months</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
          <p className="max-w-[600px]"><b>Archon gets you to ATO faster and cheaper.</b> Get listed on the federal marketplace in as little as 6 months.</p>
        </div>
      </section>
      <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen">
        <section className="my-8">
          <p className="text-5xl font-bold mb-4">Free up your devs</p>
          <p className="max-w-[600px] mb-4"><b>Your engineering team could do this in a week.</b> Our easy-to-integrate components get you ready for compliance from day one. </p>
          <div className="flex flex-wrap">

            <ProductChip icon={Sparkle32Regular} title="AI Services" />
            <ProductChip icon={LockClosed32Regular} title="Authentication" />
            <ProductChip icon={AppsList24Regular} title="Audit Logging" />
            <ProductChip icon={Door28Regular} title="Boundary Protection" />
            <div className="md:block hidden"><ProductChip icon={Key32Regular} title="Access Control" /></div>
            <div className="md:block hidden"><ProductChip icon={ContractUpRight32Regular} title="Secure DevOps" /></div>
            <div className="md:block hidden"><ProductChip icon={Alert32Regular} title="Incident Reporting" /></div>
            <div className="md:block hidden"><ProductChip icon={PeopleTeam32Regular} title="Personnel Management" /></div>
            <div className="md:block hidden"><ProductChip icon={PlugConnected32Regular} title="Remote Access" /></div>
            <div className="md:block hidden"><ProductChip icon={Apps32Regular} title="Software Management" /></div >
            <ProductChip title="And more" />
          </div >
        </section >
        <section className="my-16 flex items-center md:flex-row flex-col-reverse">
          <img src={Arch} />
          <div className="md:ml-10 md:mb-0 mb-10">
            <p className="text-5xl font-bold mb-4">And avoid the headache</p>
            <p><b>Our managed platform keeps your software secure and compliant.</b> With real-time updates, automatic patches, and tailored support, we eliminate the complexity of compliance so you can focus on innovation.</p>
          </div>
        </section>
        <section className="my-16 mt-24 flex items-center justify-center flex-col">
          <div className="md:w-4/5 mb-5">
            <p className="text-5xl font-bold md:mb-1 mb-6">Open a new market.</p>
            <p className="text-5xl font-bold text-right">And inspire America&apos;s future.</p>
          </div>
          <p className="md:text-center md:max-w-[70%]"><b>Your software can be a part of shaping the next chapter in American history.</b><br /> Improve government efficiency and compete in the government software market by bringing new technology to our nation.</p>
        </section>
      </div >
      <section className=" bg-black text-white">
        <div className="max-w-[1200px] mx-auto p-10 py-14 w-screen flex md:flex-row flex-col justify-between">
          <div className="space-y-5">
            <p className="text-5xl font-bold">If you made it this far,<br className="md:block hidden" /> we should talk.</p>
            <p>Let&apos;s schedule a meeting</p>
            <Button className={"mt-2"} url={NOTION_URL}>Get in touch with our team</Button>
          </div>
          <div className="md:self-end md:mt-0 mt-10">
            <img src={Wordmark} className="aspect-auto h-12" />
            <p className="md:text-right">San Francisco, CA<br />
              (404) 487 8173<br />
              inquiries@getarchon.com</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
