import { useState } from "react";
import { Cloud, Copy, Check, RefreshCw, Info } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SyncDialogProps {
  open: boolean;
  onClose: () => void;
  syncToken: string | null;
  onRegister: () => Promise<void>;
  onSync: () => Promise<{ success: boolean; error?: string }>;
  lastSyncTime: string | null;
}

export default function SyncDialog({ open, onClose, syncToken, onRegister, onSync, lastSyncTime }: SyncDialogProps) {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    await onRegister();
    setLoading(false);
  };

  const handleSync = async () => {
    setLoading(true);
    const result = await onSync();
    setLoading(false);
    if (!result.success) alert(result.error);
  };

  const copyToken = () => {
    if (syncToken) {
      navigator.clipboard.writeText(syncToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatTime = (iso: string) => {
    try { return new Date(iso).toLocaleString("zh-CN"); } catch { return iso; }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5" />
            云同步
          </DialogTitle>
          <DialogDescription>
            在不同设备间同步学习计划进度
          </DialogDescription>
        </DialogHeader>

        {!syncToken ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              启用云同步后，你将获得一个设备令牌。在其他设备上输入该令牌即可同步数据。
            </p>
            <Button onClick={handleRegister} disabled={loading} className="w-full">
              {loading ? "注册中..." : "启用云同步"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">设备令牌</label>
              <div className="flex gap-2 mt-1">
                <code className="flex-1 bg-muted px-3 py-2 rounded-md text-xs font-mono break-all">
                  {syncToken}
                </code>
                <Button variant="outline" size="icon" onClick={copyToken} title="复制令牌">
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {lastSyncTime && (
              <p className="text-xs text-muted-foreground">
                上次同步：{formatTime(lastSyncTime)}
              </p>
            )}

            <Button onClick={handleSync} disabled={loading} className="w-full">
              {loading ? (
                <><RefreshCw className="w-4 h-4 mr-2 animate-spin" />同步中...</>
              ) : (
                <><RefreshCw className="w-4 h-4 mr-2" />立即同步</>
              )}
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setShowHelp(!showHelp)} className="w-full">
              <Info className="w-4 h-4 mr-1" />
              {showHelp ? "收起" : "如何连接其他设备"}
            </Button>

            {showHelp && (
              <div className="text-sm text-muted-foreground space-y-2 bg-muted p-3 rounded-lg">
                <p>1. 在当前设备点击"启用云同步"获取令牌</p>
                <p>2. 在其他设备上打开本应用，点击云同步按钮</p>
                <p>3. 在其他设备上输入令牌并注册</p>
                <p>4. 在任一设备点击"立即同步"即可同步数据</p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
