# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,721、ページの関数の一番上の関数 1,600、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22898 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30706 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29735 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24284 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5233 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22642 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27593 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25712 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34215 | 205 | settings | 0520-settings.js |
| openPlot | 13530 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16448 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24929 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21728 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32464 | 193 | tools | 0480-tools-1.js |
| openWhole | 8968 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19042 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31444 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20721 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19808 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16671 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21520 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29335 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11297 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26021 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32218 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17236 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16193 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15947 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14232 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21194 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11459 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1685 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2676 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27827 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1559 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10720 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1692 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2182 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2417 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26194 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8102 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2641 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26322 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29608 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1689 | 46 | 2 | keepLine, releaseKept |
| histSel | 1667 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1694 | 7 | 2 | liveCell, liveCellOff |
| page | 1976 | 7 | 2 | setPage, settingsChanged |
| sugData | 12373 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36349 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1667 | 4 | 2 | closeNews, showNews |
| memory | 1669 | 4 | 2 | memAdd, memOp |
| fromBand | 1695 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5210 | 3 | 2 | commit, commitWork |
| stopping | 5210 | 3 | 2 | commit, commitWork |
| skinTip | 36414 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1667 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1694 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1765 | 2 | 2 | autoFold, foldKeys |
| refitT | 756 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 837 | 1 | 2 | openSettings, saveSettings |
| livePending | 1693 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5210 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11832 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12373 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35036 | 1 | 2 | clearHistImport, importHistory |
| S | 805 | 80 | 1 | openSettings |
| NF | 876 | 45 | 1 | applyNumFmt |
| commaMode | 876 | 35 | 1 | applyNumFmt |
| engineReady | 3241 | 11 | 1 | startEngine |
| ansNos | 1576 | 8 | 1 | setAnsNos |
| PRO | 1126 | 6 | 1 | proChanged |
| keysFolded | 2226 | 6 | 1 | foldKeys |
| dualKeys | 2182 | 5 | 1 | applyDualKeys |
| histTouching | 1708 | 4 | 1 | histTouchEnd |
| rpnKeys | 2135 | 4 | 1 | buildKeypad |
| digitsSeen | 27037 | 4 | 1 | digitsMark |
| histReveal | 1698 | 3 | 1 | revealHistLine |
| pinch | 1825 | 3 | 1 | bindPinch |
| engineName | 34549 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1693 | 2 | 1 | showPreview |
| progEl | 2354 | 2 | 1 | progBand |
| previewTimer | 3241 | 2 | 1 | exprChanged |
| busyTimer | 5210 | 2 | 1 | commitWork |
| flashTimer | 5507 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 756 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 734 | 1 | — | 0040-settings.js |
| clampText | 735 | 1 | — | 0040-settings.js |
| textFactor | 736 | 1 | — | 0040-settings.js |
| textScale | 737 | 1 | — | 0040-settings.js |
| histScale | 738 | 1 | — | 0040-settings.js |
| wrapMode | 746 | 1 | — | 0040-settings.js |
| wrapChars | 747 | 1 | — | 0040-settings.js |
| applyWrap | 748 | 5 | — | 0040-settings.js |
| applyTextSize | 757 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 773 | 5 | refitT | 0040-settings.js |
| setTextFactor | 780 | 8 | — | 0040-settings.js |
| saveSettings | 838 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 858 | 4 | — | 0050-number-format.js |
| localeFormat | 865 | 11 | — | 0050-number-format.js |
| groupLike | 883 | 14 | — | 0050-number-format.js |
| applyNumFmt | 898 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 928 | 14 | — | 0050-number-format.js |
| isDigit | 942 | 1 | — | 0050-number-format.js |
| ungroupDots | 948 | 5 | — | 0050-number-format.js |
| toInternal | 953 | 10 | — | 0050-number-format.js |
| basedPoint | 964 | 1 | — | 0050-number-format.js |
| toDisplay | 966 | 8 | — | 0050-number-format.js |
| mathSource | 990 | 13 | — | 0050-number-format.js |
| commaMath | 1004 | 17 | — | 0050-number-format.js |
| decSign | 1022 | 1 | — | 0050-number-format.js |
| digitSpaces | 1034 | 22 | — | 0050-number-format.js |
| groupedRun | 1059 | 11 | — | 0050-number-format.js |
| inverseProblem | 1073 | 7 | — | 0050-number-format.js |
| formatProblem | 1081 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1127 | 8 | — | 0060-pro.js |
| proOffered | 1135 | 1 | — | 0060-pro.js |
| hasPro | 1136 | 1 | — | 0060-pro.js |
| proGate | 1207 | 6 | — | 0060-pro.js |
| maxPrecision | 1213 | 1 | — | 0060-pro.js |
| try3dLeft | 1223 | 4 | — | 0060-pro.js |
| can3d | 1227 | 1 | — | 0060-pro.js |
| may3d | 1229 | 1 | — | 0060-pro.js |
| open3dOk | 1231 | 6 | — | 0060-pro.js |
| startTry3d | 1237 | 6 | — | 0060-pro.js |
| endTry3d | 1244 | 7 | — | 0060-pro.js |
| showTry3d | 1251 | 1 | — | 0060-pro.js |
| trycadLeft | 1256 | 1 | — | 0060-pro.js |
| trycadMark | 1260 | 1 | — | 0060-pro.js |
| trycadWasOn | 1261 | 1 | — | 0060-pro.js |
| cadOk | 1262 | 12 | — | 0060-pro.js |
| endTrycad | 1274 | 6 | — | 0060-pro.js |
| left3d | 1282 | 6 | — | 0060-pro.js |
| reviewApi | 1312 | 4 | — | 0060-pro.js |
| reviewRec | 1316 | 1 | — | 0060-pro.js |
| installTime | 1324 | 6 | — | 0060-pro.js |
| reviewWhy | 1331 | 22 | — | 0060-pro.js |
| reviewMoment | 1354 | 6 | — | 0060-pro.js |
| askReview | 1360 | 6 | — | 0060-pro.js |
| reviewNote | 1366 | 1 | — | 0060-pro.js |
| noteUse | 1372 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1377 | 9 | — | 0060-pro.js |
| reviewDone | 1387 | 7 | — | 0060-pro.js |
| decimalsOnly | 1401 | 1 | — | 0060-pro.js |
| optsFor | 1402 | 4 | — | 0060-pro.js |
| addNotes | 1409 | 4 | — | 0060-pro.js |
| exactBeside | 1416 | 4 | — | 0060-pro.js |
| plainerForms | 1420 | 16 | — | 0060-pro.js |
| engineOpts | 1436 | 7 | — | 0060-pro.js |
| timeLimit | 1466 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1484 | 14 | — | 0070-history.js |
| histLineCheck | 1524 | 16 | — | 0070-history.js |
| validAnsNo | 1540 | 1 | — | 0070-history.js |
| histNoOf | 1558 | 1 | — | 0070-history.js |
| numberLines | 1561 | 6 | histNo | 0070-history.js |
| ansSkip | 1575 | 1 | — | 0070-history.js |
| setAnsNos | 1584 | 4 | ansNos | 0070-history.js |
| ansOf | 1590 | 13 | — | 0070-history.js |
| ansFollowHistory | 1605 | 12 | — | 0070-history.js |
| ansNowIndex | 1618 | 6 | — | 0070-history.js |
| toAsk | 1639 | 1 | — | 0070-history.js |
| askUses | 1640 | 16 | — | 0070-history.js |
| saveHistoryNow | 1657 | 1 | — | 0070-history.js |
| trimHistory | 1660 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1719 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1725 | 1 | — | 0080-elements-1.js |
| histUser | 1726 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1727 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1753 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1768 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1779 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1801 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1807 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1826 | 1 | — | 0080-elements-1.js |
| pinchApply | 1829 | 9 | — | 0080-elements-1.js |
| freezeLong | 1842 | 9 | — | 0080-elements-1.js |
| thawLong | 1851 | 1 | — | 0080-elements-1.js |
| bindPinch | 1852 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1962 | 1 | — | 0080-elements-1.js |
| makeKey | 2001 | 44 | — | 0080-elements-1.js |
| bindPress | 2048 | 26 | — | 0080-elements-1.js |
| openVarPop | 2077 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2091 | 1 | — | 0080-elements-1.js |
| symPage | 2095 | 23 | — | 0080-elements-1.js |
| symFields | 2119 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2136 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2184 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2207 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2208 | 12 | — | 0080-elements-1.js |
| foldKeys | 2227 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2243 | 35 | — | 0080-elements-1.js |
| setPage | 2278 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2291 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2304 | 9 | — | 0080-elements-1.js |
| progOn | 2324 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2325 | 4 | — | 0080-elements-1.js |
| progType | 2330 | 7 | — | 0080-elements-1.js |
| progInt | 2338 | 5 | — | 0080-elements-1.js |
| progParts | 2343 | 11 | — | 0080-elements-1.js |
| progBand | 2355 | 10 | progEl | 0080-elements-1.js |
| progSave | 2365 | 1 | — | 0080-elements-1.js |
| rpnClean | 2381 | 9 | — | 0080-elements-1.js |
| rpnItem | 2391 | 8 | — | 0080-elements-1.js |
| rpnLine | 2400 | 1 | — | 0080-elements-1.js |
| rpnFill | 2402 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2409 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2416 | 1 | — | 0080-elements-1.js |
| rpnSave | 2418 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2419 | 1 | — | 0080-elements-1.js |
| rpnKey | 2423 | 7 | — | 0080-elements-1.js |
| rpnArg | 2433 | 14 | — | 0080-elements-1.js |
| rpnWork | 2450 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2460 | 1 | — | 0080-elements-1.js |
| rpnTake | 2461 | 15 | — | 0080-elements-1.js |
| rpnOp | 2476 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2501 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2512 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2523 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2529 | 7 | — | 0080-elements-1.js |
| rpnShown | 2540 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2553 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2584 | 6 | — | 0080-elements-1.js |
| progRefresh | 2591 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2596 | 37 | — | 0080-elements-1.js |
| offerUndo | 2642 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2665 | 8 | — | 0080-elements-1.js |
| tgt | 2677 | 1 | — | 0080-elements-1.js |
| targetChanged | 2678 | 1 | — | 0080-elements-1.js |
| boxSelected | 2680 | 1 | — | 0080-elements-1.js |
| insert | 2681 | 32 | — | 0080-elements-1.js |
| naturalKey | 2718 | 17 | — | 0080-elements-1.js |
| naturalMove | 2737 | 11 | — | 0080-elements-1.js |
| mlOn | 2755 | 1 | — | 0080-elements-1.js |
| mlSetup | 2766 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2795 | 1 | — | 0080-elements-1.js |
| mlFromField | 2798 | 12 | — | 0080-elements-1.js |
| mlChanged | 2811 | 12 | — | 0080-elements-1.js |
| mlWords | 2824 | 5 | — | 0080-elements-1.js |
| mlTeX | 2834 | 15 | — | 0080-elements-1.js |
| mlInsert | 2850 | 11 | — | 0080-elements-1.js |
| mlAction | 2862 | 9 | — | 0080-elements-1.js |
| action | 2871 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2961 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3079 | 14 | — | 0080-elements-1.js |
| autosize | 3093 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3115 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3122 | 15 | — | 0080-elements-1.js |
| revealX | 3137 | 15 | — | 0080-elements-1.js |
| focusExpr | 3152 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3170 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3203 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3219 | 12 | — | 0090-elements-2.js |
| normalizeField | 3231 | 7 | — | 0090-elements-2.js |
| noteField | 3248 | 9 | — | 0090-elements-2.js |
| stepField | 3257 | 13 | — | 0090-elements-2.js |
| syncTyping | 3272 | 1 | — | 0090-elements-2.js |
| exprChanged | 3273 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3294 | 1 | — | 0090-elements-2.js |
| asRead | 3295 | 1 | — | 0090-elements-2.js |
| treeProblem | 3297 | 15 | — | 0090-elements-2.js |
| isOpen | 3313 | 1 | — | 0090-elements-2.js |
| updateMathView | 3317 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3347 | 8 | — | 0090-elements-2.js |
| mathMarks | 3358 | 9 | — | 0090-elements-2.js |
| naturalSource | 3370 | 8 | — | 0090-elements-2.js |
| revealAt | 3378 | 10 | — | 0090-elements-2.js |
| revealIn | 3389 | 5 | — | 0090-elements-2.js |
| inputNotes | 3429 | 82 | — | 0090-elements-2.js |
| withNotes | 3512 | 10 | — | 0090-elements-2.js |
| previewFor | 3524 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3551 | 9 | — | 0090-elements-2.js |
| previewRefs | 3563 | 9 | — | 0090-elements-2.js |
| runPreview | 3572 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3609 | 16 | — | 0090-elements-2.js |
| shownText | 3626 | 6 | — | 0090-elements-2.js |
| displayResult | 3632 | 6 | — | 0090-elements-2.js |
| copyResultText | 3640 | 5 | — | 0090-elements-2.js |
| latexOf | 3648 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3682 | 20 | — | 0090-elements-2.js |
| ungroupText | 3704 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3710 | 4 | — | 0090-elements-2.js |
| resultText | 3714 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3725 | 40 | — | 0090-elements-2.js |
| supText | 3778 | 1 | — | 0090-elements-2.js |
| topApprox | 3780 | 13 | — | 0090-elements-2.js |
| resultLines | 3794 | 7 | — | 0090-elements-2.js |
| hasUnits | 3802 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3808 | 7 | — | 0090-elements-2.js |
| numberNodes | 3818 | 41 | — | 0090-elements-2.js |
| plainInto | 3860 | 14 | — | 0090-elements-2.js |
| groupText | 3880 | 14 | — | 0090-elements-2.js |
| mathWords | 3898 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3962 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3993 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4030 | 7 | — | 0090-elements-2.js |
| showResult | 4037 | 20 | — | 0090-elements-2.js |
| showReply | 4057 | 1 | — | 0090-elements-2.js |
| fitLines | 4060 | 27 | — | 0090-elements-2.js |
| isMathWord | 4090 | 1 | — | 0090-elements-2.js |
| mathResult | 4093 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4234 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4235 | 6 | — | 0090-elements-2.js |
| localMessage | 4241 | 13 | — | 0090-elements-2.js |
| sayable | 4262 | 1 | — | 0090-elements-2.js |
| POLE | 4263 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4264 | 1 | — | 0090-elements-2.js |
| typedCall | 4266 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4277 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4289 | 1 | — | 0100-giac-1.js |
| casKind | 4290 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4309 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4321 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4331 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4341 | 10 | — | 0100-giac-1.js |
| casHint | 4352 | 13 | — | 0100-giac-1.js |
| casLoad | 4368 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4372 | 9 | — | 0100-giac-1.js |
| casFailText | 4383 | 1 | — | 0100-giac-1.js |
| casPlain | 4390 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4391 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4396 | 6 | — | 0100-giac-1.js |
| casSame | 4404 | 5 | — | 0100-giac-1.js |
| casNum | 4425 | 6 | — | 0100-giac-1.js |
| casClose | 4433 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4438 | 1 | — | 0100-giac-1.js |
| listOf | 4439 | 1 | — | 0100-giac-1.js |
| casCheck | 4440 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4548 | 5 | — | 0100-giac-1.js |
| casDefinite | 4558 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4610 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4642 | 23 | — | 0100-giac-1.js |
| topSplit | 4666 | 9 | — | 0100-giac-1.js |
| casAngled | 4681 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4687 | 12 | — | 0100-giac-1.js |
| casTry | 4699 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4834 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4855 | 58 | — | 0100-giac-1.js |
| topArgs | 4914 | 10 | — | 0100-giac-1.js |
| orderNote | 4928 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4931 | 1 | — | 0100-giac-1.js |
| engineForm | 4932 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4933 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4934 | 44 | — | 0100-giac-1.js |
| exactAgain | 4989 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5000 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5037 | 15 | — | 0100-giac-1.js |
| quantityName | 5052 | 1 | — | 0100-giac-1.js |
| dimText | 5054 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5066 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5071 | 25 | — | 0100-giac-1.js |
| showPreview | 5104 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5116 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5117 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5118 | 36 | — | 0100-giac-1.js |
| inchHint | 5157 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5168 | 1 | — | 0100-giac-1.js |
| symbolNote | 5171 | 20 | — | 0100-giac-1.js |
| inchNote | 5191 | 11 | — | 0100-giac-1.js |
| cutMessage | 5203 | 6 | — | 0100-giac-1.js |
| commit | 5221 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5233 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5501 | 1 | — | 0100-giac-1.js |
| keptStale | 5502 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5504 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5508 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5515 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5559 | 19 | — | 0100-giac-1.js |
| releaseKept | 5580 | 31 | kept | 0100-giac-1.js |
| keptCut | 5617 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5665 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5689 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5699 | 16 | — | 0100-giac-1.js |
| definitionMade | 5715 | 30 | — | 0100-giac-1.js |
| setInput | 5745 | 8 | — | 0100-giac-1.js |
| hasAns | 5759 | 1 | — | 0110-giac-2.js |
| ansResolved | 5760 | 13 | — | 0110-giac-2.js |
| ansAgain | 5778 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5802 | 7 | — | 0110-giac-2.js |
| announce | 5834 | 7 | — | 0110-giac-2.js |
| formBoxes | 5867 | 1 | — | 0110-giac-2.js |
| cfRow | 5869 | 1 | — | 0110-giac-2.js |
| cfCol | 5870 | 1 | — | 0110-giac-2.js |
| cfOp | 5871 | 1 | — | 0110-giac-2.js |
| cfBig | 5872 | 1 | — | 0110-giac-2.js |
| cfT | 5873 | 1 | — | 0110-giac-2.js |
| cfLbl | 5874 | 1 | — | 0110-giac-2.js |
| textWidth | 5974 | 1 | — | 0110-giac-2.js |
| cfTeX | 5976 | 1 | — | 0110-giac-2.js |
| renderTeX | 5977 | 4 | — | 0110-giac-2.js |
| scanBox | 5985 | 11 | — | 0110-giac-2.js |
| boxText | 5997 | 5 | — | 0110-giac-2.js |
| isName | 6002 | 1 | — | 0110-giac-2.js |
| asUnknown | 6005 | 5 | — | 0110-giac-2.js |
| formUnknown | 6013 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6015 | 9 | — | 0110-giac-2.js |
| formVar | 6025 | 5 | — | 0110-giac-2.js |
| formValue | 6030 | 10 | — | 0110-giac-2.js |
| eqNames | 6041 | 4 | — | 0110-giac-2.js |
| countEq | 6045 | 1 | — | 0110-giac-2.js |
| formProblems | 6047 | 36 | — | 0110-giac-2.js |
| formMissing | 6084 | 9 | — | 0110-giac-2.js |
| openForm | 6094 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6217 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6279 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6303 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6353 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6357 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6392 | 7 | — | 0110-giac-2.js |
| showCellPos | 6399 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6404 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6432 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6442 | 1 | — | 0110-giac-2.js |
| buildEquations | 6443 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6477 | 2 | — | 0110-giac-2.js |
| removeEquation | 6479 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6490 | 6 | — | 0110-giac-2.js |
| eqSide | 6497 | 5 | — | 0110-giac-2.js |
| solveExpr | 6502 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6516 | 4 | — | 0110-giac-2.js |
| closeForm | 6520 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6532 | 4 | — | 0110-giac-2.js |
| focusBox | 6539 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6548 | 11 | — | 0110-giac-2.js |
| formEnter | 6562 | 17 | — | 0110-giac-2.js |
| formChanged | 6579 | 67 | — | 0110-giac-2.js |
| revealResult | 6650 | 14 | — | 0110-giac-2.js |
| formInsert | 6665 | 17 | — | 0110-giac-2.js |
| formCalculate | 6682 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6715 | 8 | — | 0110-giac-2.js |
| formRestore | 6723 | 8 | — | 0110-giac-2.js |
| formRemember | 6732 | 19 | — | 0110-giac-2.js |
| keepDraft | 6754 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6759 | 5 | — | 0110-giac-2.js |
| formStep | 6765 | 14 | — | 0110-giac-2.js |
| formClear | 6779 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6790 | 23 | — | 0110-giac-2.js |
| matrixCells | 6814 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6824 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6837 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6854 | 11 | — | 0110-giac-2.js |
| pasteValue | 6867 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6875 | 10 | — | 0110-giac-2.js |
| pastedValues | 6886 | 12 | — | 0110-giac-2.js |
| pasteText | 6900 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6906 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6973 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6982 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7011 | 27 | — | 0110-giac-2.js |
| parseBlock | 7038 | 17 | — | 0110-giac-2.js |
| formPaste | 7055 | 42 | — | 0110-giac-2.js |
| splitTop | 7099 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7110 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7153 | 8 | — | 0110-giac-2.js |
| hasX | 7167 | 1 | — | 0110-giac-2.js |
| r6 | 7168 | 1 | — | 0110-giac-2.js |
| eqVars | 7169 | 4 | — | 0110-giac-2.js |
| formGraphable | 7173 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7193 | 11 | — | 0110-giac-2.js |
| around | 7204 | 1 | — | 0110-giac-2.js |
| pairText | 7205 | 1 | — | 0110-giac-2.js |
| formGraph | 7206 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7290 | 11 | — | 0120-giac-3.js |
| plotSystem | 7302 | 15 | — | 0120-giac-3.js |
| matrixRows | 7328 | 15 | — | 0120-giac-3.js |
| graphRoute | 7343 | 32 | — | 0120-giac-3.js |
| graphOf | 7375 | 23 | — | 0120-giac-3.js |
| graphLabel | 7399 | 2 | — | 0120-giac-3.js |
| plottable | 7406 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7415 | 1 | — | 0120-giac-3.js |
| beforeClose | 7417 | 4 | — | 0120-giac-3.js |
| selectBox | 7423 | 17 | — | 0120-giac-3.js |
| firstPart | 7442 | 5 | — | 0120-giac-3.js |
| referenceParts | 7460 | 1 | — | 0120-giac-3.js |
| referenceText | 7461 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7462 | 1 | — | 0120-giac-3.js |
| lineRefs | 7464 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7465 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7487 | 16 | — | 0120-giac-3.js |
| rowValue | 7533 | 7 | — | 0120-giac-3.js |
| insertText | 7543 | 7 | — | 0120-giac-3.js |
| wrapValue | 7550 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7564 | 7 | — | 0120-giac-3.js |
| roundHowText | 7572 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7578 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7603 | 4 | — | 0120-giac-3.js |
| halfUlp | 7608 | 6 | — | 0120-giac-3.js |
| keptValue | 7621 | 7 | — | 0120-giac-3.js |
| applyUnc | 7630 | 10 | — | 0120-giac-3.js |
| settlePM | 7644 | 1 | — | 0120-giac-3.js |
| settleUnc | 7649 | 21 | — | 0120-giac-3.js |
| pmRight | 7688 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7689 | 1 | — | 0120-giac-3.js |
| lossKind | 7690 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7705 | 1 | — | 0120-giac-3.js |
| lossFound | 7708 | 17 | — | 0120-giac-3.js |
| settleLoss | 7727 | 31 | — | 0120-giac-3.js |
| lossPreview | 7760 | 6 | — | 0120-giac-3.js |
| decParts | 7768 | 6 | — | 0120-giac-3.js |
| sigDigits | 7775 | 1 | — | 0120-giac-3.js |
| roundSig | 7777 | 12 | — | 0120-giac-3.js |
| decAgree | 7790 | 7 | — | 0120-giac-3.js |
| curPrecision | 7798 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7802 | 1 | — | 0120-giac-3.js |
| ansBack | 7818 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7836 | 1 | — | 0120-giac-3.js |
| bigGet | 7842 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7845 | 1 | — | 0120-giac-3.js |
| bigTried | 7846 | 1 | — | 0120-giac-3.js |
| hpGet | 7847 | 1 | — | 0120-giac-3.js |
| selUnc | 7851 | 5 | — | 0120-giac-3.js |
| lineUsable | 7857 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7859 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7863 | 5 | — | 0120-giac-3.js |
| refApprox | 7869 | 12 | — | 0120-giac-3.js |
| refineRefs | 7885 | 31 | — | 0120-giac-3.js |
| askExact | 7922 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7929 | 10 | — | 0120-giac-3.js |
| knowSure | 7941 | 17 | — | 0120-giac-3.js |
| sureRefs | 7959 | 1 | — | 0120-giac-3.js |
| lineAgain | 7965 | 1 | — | 0120-giac-3.js |
| bigExact | 7966 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8008 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8020 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8026 | 4 | — | 0120-giac-3.js |
| insertResult | 8031 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8069 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8078 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8080 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8086 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8087 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8095 | 1 | — | 0120-giac-3.js |
| renderHistory | 8103 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8142 | 4 | — | 0120-giac-3.js |
| drawOlder | 8146 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8161 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8165 | 12 | — | 0120-giac-3.js |
| historyItem | 8178 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8241 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8267 | 16 | — | 0120-giac-3.js |
| oneItems | 8289 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8290 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8291 | 11 | — | 0120-giac-3.js |
| oneLines | 8302 | 14 | — | 0120-giac-3.js |
| edgeFade | 8318 | 6 | — | 0120-giac-3.js |
| fadeSel | 8328 | 1 | — | 0120-giac-3.js |
| fadesIn | 8329 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8342 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8351 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8377 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8428 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8429 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8437 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8471 | 92 | — | 0120-giac-3.js |
| functionOfX | 8566 | 8 | — | 0120-giac-3.js |
| outerParens | 8575 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8594 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8653 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8663 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8673 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8686 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8690 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8702 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8715 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8718 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8738 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8744 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8745 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8752 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8781 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8782 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8786 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8806 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8921 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8968 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9157 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9222 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9254 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9275 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10387 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10399 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10422 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10425 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10429 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10446 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10450 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10451 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10463 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10474 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10536 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10575 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10704 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10746 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10753 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10754 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10767 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10768 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10769 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10775 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10801 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10809 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10875 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10917 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10926 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10935 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10944 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10954 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10968 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10984 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10989 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11001 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11002 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11004 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11007 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11014 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11026 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11027 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11029 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11038 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11053 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11064 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11065 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11082 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11098 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11113 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11127 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11128 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11130 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11177 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11195 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11203 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11224 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11225 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11236 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11249 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11283 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11297 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11451 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11460 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11478 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11487 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11508 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11514 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11535 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11541 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11551 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11566 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11598 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11603 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11642 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11671 | 17 | — | 0150-a-line-of-the.js |
| panel | 11690 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11735 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11804 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11812 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11833 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11838 | 14 | — | 0160-examples.js |
| runStarter | 11852 | 6 | nextOpts | 0160-examples.js |
| useExample | 12002 | 5 | — | 0160-examples.js |
| openExamples | 12007 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12041 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12076 | 7 | — | 0170-catalogs.js |
| catName | 12120 | 1 | — | 0170-catalogs.js |
| openCatalog | 12239 | 73 | — | 0170-catalogs.js |
| catalogRow | 12312 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12346 | 11 | — | 0170-catalogs.js |
| useItem | 12357 | 5 | — | 0170-catalogs.js |
| unitText | 12399 | 5 | — | 0170-catalogs.js |
| loadSugData | 12404 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12411 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12439 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12455 | 15 | — | 0170-catalogs.js |
| unitsIn | 12472 | 14 | — | 0170-catalogs.js |
| unitNote | 12486 | 1 | — | 0170-catalogs.js |
| conversionChips | 12502 | 13 | — | 0170-catalogs.js |
| nameChips | 12517 | 40 | — | 0170-catalogs.js |
| unitCategory | 12558 | 4 | — | 0170-catalogs.js |
| showSuggest | 12562 | 11 | — | 0170-catalogs.js |
| applySuggest | 12574 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12595 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12637 | 62 | — | 0170-catalogs.js |
| argContext | 12704 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12722 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12758 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12786 | 1 | — | 0180-plot.js |
| topParts | 12788 | 12 | — | 0180-plot.js |
| topEquals | 12801 | 9 | — | 0180-plot.js |
| lineItems | 12813 | 28 | — | 0180-plot.js |
| equal2dKey | 12845 | 1 | — | 0180-plot.js |
| equal2dFor | 12846 | 9 | — | 0180-plot.js |
| plotItems | 12855 | 7 | — | 0180-plot.js |
| itemDefines | 12865 | 1 | — | 0180-plot.js |
| boxKind | 12879 | 1 | — | 0180-plot.js |
| tRange | 12881 | 1 | — | 0180-plot.js |
| sampleCurve | 12883 | 27 | — | 0180-plot.js |
| marchCells | 12912 | 48 | — | 0180-plot.js |
| gridAxis | 12960 | 1 | — | 0180-plot.js |
| computeImplicit | 12962 | 50 | — | 0180-plot.js |
| implicitWindow | 13013 | 8 | — | 0180-plot.js |
| shownExpr | 13024 | 1 | — | 0180-plot.js |
| setItems | 13025 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13066 | 1 | — | 0190-sliders.js |
| sliderLetters | 13068 | 13 | — | 0190-sliders.js |
| withSliders | 13082 | 4 | — | 0190-sliders.js |
| sliderOf | 13089 | 9 | — | 0190-sliders.js |
| sliderSet | 13098 | 5 | — | 0190-sliders.js |
| sliderValues | 13103 | 5 | — | 0190-sliders.js |
| sliderShown | 13108 | 1 | — | 0190-sliders.js |
| sliderBox | 13111 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13237 | 22 | — | 0190-sliders.js |
| sliderGif | 13261 | 39 | — | 0190-sliders.js |
| frameWithBand | 13301 | 12 | — | 0190-sliders.js |
| closedCurve | 13315 | 6 | — | 0190-sliders.js |
| selfCrossings | 13327 | 35 | — | 0190-sliders.js |
| crossesItself | 13362 | 38 | — | 0190-sliders.js |
| overlapShare | 13403 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13439 | 1 | — | 0190-sliders.js |
| curveValue | 13440 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13456 | 23 | — | 0190-sliders.js |
| computeCurves | 13479 | 12 | — | 0190-sliders.js |
| curvesBox | 13492 | 8 | — | 0190-sliders.js |
| drawCurves | 13500 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13520 | 10 | — | 0190-sliders.js |
| openPlot | 13530 | 204 | — | 0190-sliders.js |
| openPlotWith | 13742 | 30 | — | 0190-sliders.js |
| askEngine | 13778 | 4 | — | 0190-sliders.js |
| numValue | 13786 | 5 | — | 0190-sliders.js |
| exactText | 13792 | 4 | — | 0190-sliders.js |
| withoutC | 13799 | 8 | — | 0190-sliders.js |
| applyPending | 13808 | 45 | — | 0190-sliders.js |
| compute | 13853 | 98 | — | 0190-sliders.js |
| autoView | 13951 | 50 | — | 0190-sliders.js |
| ctlRoom | 14002 | 4 | — | 0190-sliders.js |
| withoutRoom | 14007 | 5 | — | 0190-sliders.js |
| gifRoom | 14013 | 5 | — | 0190-sliders.js |
| niceStep | 14018 | 6 | — | 0190-sliders.js |
| engineNum | 14025 | 3 | — | 0190-sliders.js |
| fmt | 14029 | 7 | — | 0190-sliders.js |
| gridValues | 14038 | 8 | — | 0190-sliders.js |
| viewOk | 14047 | 4 | — | 0190-sliders.js |
| draw | 14051 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14162 | 27 | — | 0190-sliders.js |
| shortValue | 14191 | 10 | — | 0190-sliders.js |
| zoom | 14201 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14232 | 134 | — | 0190-sliders.js |
| showPoint | 14366 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14392 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14440 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14441 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14446 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14462 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14466 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14467 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14482 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14511 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14521 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14542 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14601 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14605 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14616 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14627 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14638 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14663 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14678 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14699 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14713 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14732 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14750 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14752 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14765 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14794 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14799 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14812 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14820 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14822 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14841 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14864 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14870 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14878 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14897 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14928 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14940 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14953 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14955 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14960 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14966 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14967 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14969 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14970 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14977 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14995 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15022 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15090 | 62 | — | 0230-area.js |
| syncAreaBox | 15153 | 8 | — | 0230-area.js |
| setAreaOpen | 15163 | 11 | — | 0230-area.js |
| revToggled | 15176 | 11 | — | 0230-area.js |
| revFailed | 15195 | 6 | — | 0230-area.js |
| revLit | 15201 | 1 | — | 0230-area.js |
| revTo3d | 15202 | 25 | — | 0230-area.js |
| revHint | 15229 | 13 | — | 0230-area.js |
| revReady | 15244 | 7 | — | 0230-area.js |
| buildShapes | 15255 | 27 | — | 0230-area.js |
| buildShapes2d | 15282 | 1 | — | 0230-area.js |
| drawShape2d | 15285 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15296 | 23 | — | 0230-area.js |
| areaG | 15319 | 1 | — | 0230-area.js |
| areaTyped | 15323 | 1 | — | 0230-area.js |
| areaPairChanged | 15324 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15396 | 16 | — | 0230-area.js |
| findCrossings | 15416 | 34 | — | 0230-area.js |
| crossingsOver | 15453 | 12 | — | 0230-area.js |
| niceNumber | 15467 | 14 | — | 0230-area.js |
| short | 15481 | 1 | — | 0230-area.js |
| numberPart | 15483 | 4 | — | 0230-area.js |
| splitRoots | 15488 | 8 | — | 0230-area.js |
| computeArea | 15499 | 11 | — | 0230-area.js |
| areaKey | 15511 | 4 | — | 0230-area.js |
| showAreaMode | 15515 | 7 | — | 0230-area.js |
| setAreaMode | 15522 | 11 | — | 0230-area.js |
| revealArea | 15534 | 9 | — | 0230-area.js |
| computeAreaOnly | 15544 | 75 | — | 0230-area.js |
| seriesY | 15621 | 11 | — | 0230-area.js |
| drawArea | 15632 | 88 | — | 0230-area.js |
| fmtK | 15721 | 5 | — | 0230-area.js |
| revState | 15727 | 4 | — | 0230-area.js |
| revUndoable | 15731 | 12 | — | 0230-area.js |
| revRestore | 15743 | 7 | — | 0230-area.js |
| revOpen | 15751 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15770 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15771 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15773 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15778 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15790 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15793 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15807 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15841 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15848 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15856 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15876 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15886 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15890 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15945 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15947 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16085 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16112 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16193 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16337 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16369 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16382 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16398 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16399 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16401 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16413 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16426 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16433 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16437 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16448 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16654 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16671 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16837 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16855 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16858 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16882 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16902 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16909 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16934 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16947 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17013 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17127 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17162 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17175 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17205 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17227 | 1 | — | 0260-volume.js |
| shapeTo3d | 17229 | 7 | — | 0260-volume.js |
| buildVolume3d | 17236 | 143 | — | 0260-volume.js |
| volumeAuto | 17381 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17393 | 6 | — | 0260-volume.js |
| drawSphere | 17401 | 25 | — | 0260-volume.js |
| clearVolume | 17427 | 8 | — | 0260-volume.js |
| setVolumeShade | 17437 | 15 | — | 0260-volume.js |
| solidNow | 17460 | 7 | — | 0260-volume.js |
| showSolidValues | 17467 | 17 | — | 0260-volume.js |
| solidRefresh | 17485 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17490 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17497 | 30 | — | 0260-volume.js |
| volumeSetup | 17528 | 10 | — | 0260-volume.js |
| realRegion | 17548 | 10 | — | 0260-volume.js |
| findRealRegion | 17558 | 58 | — | 0260-volume.js |
| signChanges | 17617 | 9 | — | 0260-volume.js |
| polar | 17626 | 1 | — | 0260-volume.js |
| regionExpr | 17629 | 6 | — | 0260-volume.js |
| regionNumeric | 17637 | 10 | — | 0260-volume.js |
| regionDigits | 17648 | 1 | — | 0260-volume.js |
| regionExact | 17654 | 1 | — | 0260-volume.js |
| regionIntegral | 17657 | 9 | — | 0260-volume.js |
| aboutValue | 17667 | 1 | — | 0260-volume.js |
| computeVolume | 17670 | 32 | — | 0260-volume.js |
| encOffer | 17705 | 9 | — | 0260-volume.js |
| computeSurface | 17716 | 64 | — | 0260-volume.js |
| encD | 17803 | 1 | — | 0260-volume.js |
| encGrid | 17805 | 5 | — | 0260-volume.js |
| encParts | 17811 | 22 | — | 0260-volume.js |
| encEdge | 17835 | 14 | — | 0260-volume.js |
| nearSimples | 17850 | 12 | — | 0260-volume.js |
| nearSimple | 17862 | 1 | — | 0260-volume.js |
| shiftSq | 17864 | 1 | — | 0260-volume.js |
| encValues | 17866 | 1 | — | 0260-volume.js |
| encRound | 17868 | 39 | — | 0260-volume.js |
| encRect | 17909 | 33 | — | 0260-volume.js |
| encSum | 17944 | 28 | — | 0260-volume.js |
| encNumeric | 17974 | 6 | — | 0260-volume.js |
| encText | 17981 | 12 | — | 0260-volume.js |
| encExpr | 17995 | 13 | — | 0260-volume.js |
| encIntegral | 18010 | 20 | — | 0260-volume.js |
| encRegion | 18033 | 34 | — | 0260-volume.js |
| computeEnclosed | 18068 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18158 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18159 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18172 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18184 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18205 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18207 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18306 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18378 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18395 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18395 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18397 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18404 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18419 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18427 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18433 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18467 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18477 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18489 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18573 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18579 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18588 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18661 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18663 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18672 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18697 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18728 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18794 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18814 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18827 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18838 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18839 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18895 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18896 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18902 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18926 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18935 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18966 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18973 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18976 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18983 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19001 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19005 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19029 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19036 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19041 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19042 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19226 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19239 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19289 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19297 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19313 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19347 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19365 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19366 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19373 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19379 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19391 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19396 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19411 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19430 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19451 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19501 | 10 | — | 0290-3d-plot-1.js |
| labText | 19512 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19515 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19516 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19527 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19542 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19547 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19566 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19581 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19610 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19612 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19614 | 1 | — | 0290-3d-plot-1.js |
| digits | 19616 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19626 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19630 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19637 | 29 | — | 0290-3d-plot-1.js |
| digText | 19667 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19676 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19678 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19680 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19684 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19696 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19776 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19785 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19801 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19808 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19981 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20008 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20037 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20058 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20070 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20083 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20096 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20156 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20159 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20188 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20266 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20297 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20339 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20385 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20392 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20398 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20407 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20412 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20418 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20419 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20420 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20424 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20425 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20426 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20434 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20486 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20510 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20567 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20597 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20628 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20652 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20659 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20714 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20721 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20932 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20951 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20994 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20997 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20998 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21000 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21004 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21010 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21125 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21174 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21194 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21329 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21342 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21399 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21520 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21685 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21728 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21928 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21949 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21951 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21962 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21981 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22012 | 1 | — | 0310-3d-plot-3.js |
| pp | 22014 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22017 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22024 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22034 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22041 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22079 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22119 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22127 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22134 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22164 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22166 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22173 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22190 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22204 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22279 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22394 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22464 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22493 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22546 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22571 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22630 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22642 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22894 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22898 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23681 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23694 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23715 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23746 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23967 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23969 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23979 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23981 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23984 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23985 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23991 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24002 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24003 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24016 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24049 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24063 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24083 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24106 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24130 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24151 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24166 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24186 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24212 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24222 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24245 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24258 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24284 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24814 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24820 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24822 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24841 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24899 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24903 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24909 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24917 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24929 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25132 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25135 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25138 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25139 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25140 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25166 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25173 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25185 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25194 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25214 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25237 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25243 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25247 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25266 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25304 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25348 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25382 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25384 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25385 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25391 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25393 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25405 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25418 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25430 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25441 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25460 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25473 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25495 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25502 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25514 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25519 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25564 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25592 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25607 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25644 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25712 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25925 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25950 | 14 | — | 0380-user-definitions.js |
| noteNames | 25965 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25981 | 26 | — | 0380-user-definitions.js |
| renameDef | 26011 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26020 | 1 | — | 0380-user-definitions.js |
| openDefs | 26021 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26168 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26176 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26195 | 9 | — | 0390-exchange-rates.js |
| openRates | 26204 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26238 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26248 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26249 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26258 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26269 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26279 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26323 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26344 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26356 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26369 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26382 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26383 | 28 | — | 0400-history-search-selection.js |
| selKey | 26416 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26417 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26441 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26466 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26474 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26502 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26510 | 12 | — | 0400-history-search-selection.js |
| selMore | 26522 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26595 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26600 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26612 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26613 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26629 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26638 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26663 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26688 | 12 | — | 0410-memory-keys.js |
| showMemory | 26700 | 6 | — | 0410-memory-keys.js |
| memOp | 26712 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26729 | 3 | — | 0410-memory-keys.js |
| memAdd | 26732 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26782 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26799 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26809 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26815 | 5 | — | 0420-what-is-new.js |
| closeNews | 26822 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26823 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26868 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26891 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26892 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26895 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26906 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26908 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26937 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26947 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26952 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26961 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27011 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27013 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27029 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27038 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27047 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27065 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27087 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27105 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27114 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27131 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27134 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27140 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27149 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27159 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27170 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27194 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27215 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27216 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27230 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27236 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27242 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27257 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27361 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27368 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27396 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27402 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27411 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27418 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27427 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27432 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27437 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27438 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27439 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27448 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27453 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27464 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27471 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27495 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27498 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27515 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27546 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27553 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27556 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27559 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27563 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27574 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27593 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27812 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27830 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27832 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27840 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27843 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27852 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27859 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27866 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27894 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27895 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27899 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27911 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27925 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27987 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28020 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28109 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28122 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28155 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28218 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28220 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28256 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28277 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28289 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28302 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28308 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28316 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28377 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28387 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28397 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28500 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28575 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28625 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28698 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28738 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28743 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28749 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28807 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28816 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28836 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28837 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28838 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28840 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28843 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28844 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28890 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28909 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28915 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28921 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28967 | 1 | — | 0450-conversion.js |
| fuelFrom | 28968 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28971 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28990 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28992 | 5 | — | 0460-statistics-1.js |
| statNum | 28998 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29013 | 5 | — | 0460-statistics-1.js |
| statVal | 29022 | 4 | — | 0460-statistics-1.js |
| statPlain | 29034 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29045 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29057 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29069 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29082 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29089 | 4 | — | 0460-statistics-1.js |
| statMedian | 29099 | 1 | — | 0460-statistics-1.js |
| statSum | 29103 | 5 | — | 0460-statistics-1.js |
| statOne | 29109 | 17 | — | 0460-statistics-1.js |
| allSame | 29129 | 1 | — | 0460-statistics-1.js |
| statLine | 29132 | 17 | — | 0460-statistics-1.js |
| statR2 | 29151 | 10 | — | 0460-statistics-1.js |
| statModels | 29162 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29281 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29291 | 14 | — | 0460-statistics-1.js |
| slipKey | 29333 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29335 | 155 | — | 0460-statistics-1.js |
| importDecode | 29505 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29522 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29543 | 7 | — | 0460-statistics-1.js |
| importParse | 29551 | 33 | — | 0460-statistics-1.js |
| importFailText | 29584 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29595 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29610 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29685 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29709 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29715 | 2 | — | 0460-statistics-1.js |
| noteWord | 29719 | 1 | — | 0460-statistics-1.js |
| noteUses | 29721 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29735 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30411 | 9 | — | 0460-statistics-1.js |
| DISTS | 30421 | 7 | — | 0460-statistics-1.js |
| distCheck | 30430 | 7 | — | 0460-statistics-1.js |
| distPdf | 30438 | 14 | — | 0460-statistics-1.js |
| distMoments | 30473 | 7 | — | 0470-statistics-2.js |
| distRange | 30480 | 8 | — | 0470-statistics-2.js |
| distExpr | 30494 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30511 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30554 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30582 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30598 | 8 | — | 0470-statistics-2.js |
| tickNum | 30606 | 1 | — | 0470-statistics-2.js |
| binStep | 30610 | 10 | — | 0470-statistics-2.js |
| statPoly | 30621 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30642 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30644 | 1 | — | 0470-statistics-2.js |
| statsNow | 30650 | 1 | — | 0470-statistics-2.js |
| statsWith | 30657 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30669 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30692 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30706 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31444 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31829 | 1 | — | 0480-tools-1.js |
| toolMatches | 31830 | 6 | — | 0480-tools-1.js |
| toolTexts | 31841 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31854 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31863 | 4 | — | 0480-tools-1.js |
| toolMoment | 31872 | 1 | — | 0480-tools-1.js |
| toolCopy | 31873 | 1 | — | 0480-tools-1.js |
| toolKeep | 31874 | 1 | — | 0480-tools-1.js |
| toolMemo | 31876 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31877 | 1 | — | 0480-tools-1.js |
| itApi | 31878 | 8 | — | 0480-tools-1.js |
| loadCAD | 31887 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31893 | 4 | — | 0480-tools-1.js |
| cadApi | 31897 | 12 | — | 0480-tools-1.js |
| openCAD | 31909 | 4 | — | 0480-tools-1.js |
| pickCad | 31915 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31940 | 8 | — | 0480-tools-1.js |
| cadArrived | 31948 | 26 | — | 0480-tools-1.js |
| loadAR | 31975 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31978 | 4 | — | 0480-tools-1.js |
| arApi | 31984 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31991 | 3 | — | 0480-tools-1.js |
| loadTech | 31997 | 4 | — | 0480-tools-1.js |
| jsonOf | 32001 | 1 | — | 0480-tools-1.js |
| techApi | 32002 | 23 | — | 0480-tools-1.js |
| openTech | 32025 | 3 | — | 0480-tools-1.js |
| addToolLine | 32030 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32044 | 1 | — | 0480-tools-1.js |
| itKindOf | 32049 | 15 | — | 0480-tools-1.js |
| itWork | 32064 | 4 | — | 0480-tools-1.js |
| itPreview | 32069 | 8 | — | 0480-tools-1.js |
| itCommit | 32078 | 8 | — | 0480-tools-1.js |
| updateItBand | 32089 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32105 | 3 | — | 0480-tools-1.js |
| useTool | 32108 | 11 | — | 0480-tools-1.js |
| toolRow | 32119 | 5 | — | 0480-tools-1.js |
| openTools | 32124 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32190 | 2 | — | 0480-tools-1.js |
| PV | 32193 | 23 | — | 0480-tools-1.js |
| PHYS | 32218 | 144 | — | 0480-tools-1.js |
| sigDigits | 32363 | 8 | — | 0480-tools-1.js |
| sigRound | 32373 | 13 | — | 0480-tools-1.js |
| unitShow | 32387 | 1 | — | 0480-tools-1.js |
| supNum | 32388 | 1 | — | 0480-tools-1.js |
| unitDim | 32391 | 8 | — | 0480-tools-1.js |
| physValue | 32401 | 14 | — | 0480-tools-1.js |
| physParse | 32416 | 6 | — | 0480-tools-1.js |
| physSolve | 32423 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32464 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32665 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32666 | 1 | — | 0480-tools-1.js |
| prRng | 32669 | 5 | — | 0480-tools-1.js |
| prGcd | 32674 | 1 | — | 0480-tools-1.js |
| prQ | 32675 | 1 | — | 0480-tools-1.js |
| prQtext | 32676 | 1 | — | 0480-tools-1.js |
| prPoly | 32679 | 9 | — | 0480-tools-1.js |
| prMake | 32689 | 75 | — | 0480-tools-1.js |
| prSteps | 32765 | 1 | — | 0480-tools-1.js |
| prAsk | 32766 | 6 | — | 0480-tools-1.js |
| prAnswer | 32773 | 8 | — | 0480-tools-1.js |
| prParts | 32782 | 7 | — | 0480-tools-1.js |
| prJudge | 32790 | 23 | — | 0480-tools-1.js |
| prHint | 32814 | 11 | — | 0480-tools-1.js |
| prRedo | 32825 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32826 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32827 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32831 | 2 | — | 0480-tools-1.js |
| prIsIT | 32833 | 1 | — | 0480-tools-1.js |
| prSub | 32834 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32835 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32836 | 76 | — | 0480-tools-1.js |
| prAskIT | 32912 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32938 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32950 | 18 | — | 0480-tools-1.js |
| prHintIT | 32969 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32997 | 32 | — | 0480-tools-1.js |
| itGoName | 33145 | 6 | — | 0490-tools-2.js |
| itGo | 33151 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33156 | 23 | — | 0490-tools-2.js |
| openITIndex | 33179 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33193 | 13 | — | 0490-tools-2.js |
| prPrint | 33206 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33216 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33326 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33410 | 1 | — | 0490-tools-2.js |
| cardOf | 33419 | 1 | — | 0490-tools-2.js |
| levelName | 33420 | 1 | — | 0490-tools-2.js |
| openLearn | 33421 | 30 | — | 0490-tools-2.js |
| cardGraph | 33452 | 34 | — | 0490-tools-2.js |
| cardExample | 33490 | 18 | — | 0490-tools-2.js |
| cardSection | 33508 | 1 | — | 0490-tools-2.js |
| symLearned | 33525 | 1 | — | 0490-tools-2.js |
| symDictInto | 33526 | 26 | — | 0490-tools-2.js |
| symExample | 33556 | 7 | — | 0490-tools-2.js |
| symSlider | 33564 | 25 | — | 0490-tools-2.js |
| openSymCard | 33590 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33617 | 33 | — | 0490-tools-2.js |
| openCard | 33651 | 34 | — | 0490-tools-2.js |
| autoArgs | 33686 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33696 | 27 | — | 0490-tools-2.js |
| keyWhere | 33727 | 8 | — | 0490-tools-2.js |
| howShown | 33735 | 1 | — | 0490-tools-2.js |
| howGo | 33736 | 1 | — | 0490-tools-2.js |
| howRow | 33737 | 9 | — | 0490-tools-2.js |
| cardForLine | 33747 | 24 | — | 0490-tools-2.js |
| cardKeys | 33772 | 1 | — | 0490-tools-2.js |
| cardHow | 33777 | 7 | — | 0490-tools-2.js |
| lsE | 33785 | 1 | — | 0490-tools-2.js |
| lsS | 33786 | 1 | — | 0490-tools-2.js |
| lessonFill | 33797 | 10 | — | 0490-tools-2.js |
| prHow | 33808 | 1 | — | 0490-tools-2.js |
| unitSheet | 33811 | 10 | — | 0490-tools-2.js |
| newestLine | 33824 | 1 | — | 0490-tools-2.js |
| openToolId | 33825 | 1 | — | 0490-tools-2.js |
| open3dTry | 33826 | 7 | — | 0490-tools-2.js |
| needLine | 33833 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33834 | 36 | — | 0490-tools-2.js |
| openAppCard | 33870 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33889 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33894 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33902 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33914 | 8 | — | 0500-lists.js |
| openLists | 33922 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33932 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33998 | 2 | — | 0510-result-actions.js |
| copyActs | 34000 | 1 | — | 0510-result-actions.js |
| valueSheet | 34001 | 6 | — | 0510-result-actions.js |
| resultSheet | 34015 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34028 | 7 | — | 0510-result-actions.js |
| keepResult | 34042 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34215 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34420 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34457 | 11 | — | 0520-settings.js |
| fitBar | 34474 | 8 | — | 0520-settings.js |
| fitEntry | 34492 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34508 | 10 | — | 0520-settings.js |
| precisionSheet | 34519 | 14 | — | 0520-settings.js |
| cycle | 34533 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34559 | 5 | — | 0530-about.js |
| shareApp | 34565 | 6 | — | 0530-about.js |
| sendFeedback | 34573 | 9 | — | 0530-about.js |
| openAbout | 34582 | 51 | — | 0530-about.js |
| loadLicenses | 34634 | 10 | — | 0530-about.js |
| openLicenses | 34644 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34674 | 1 | — | 0540-pro.js |
| proPrompt | 34680 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34717 | 5 | — | 0540-pro.js |
| openTerms | 34725 | 1 | — | 0540-pro.js |
| cautionLine | 34731 | 4 | — | 0540-pro.js |
| joinSentences | 34736 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34741 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34753 | 1 | — | 0540-pro.js |
| PRO_LINE | 34755 | 24 | — | 0540-pro.js |
| PRO_INFO | 34780 | 32 | — | 0540-pro.js |
| proFeatures | 34816 | 7 | — | 0540-pro.js |
| proIco | 34846 | 6 | — | 0540-pro.js |
| freeFeatures | 34853 | 6 | — | 0540-pro.js |
| openPro | 34859 | 7 | — | 0540-pro.js |
| proStrip | 34870 | 18 | — | 0540-pro.js |
| fillPro | 34888 | 78 | — | 0540-pro.js |
| buyPro | 34966 | 4 | — | 0540-pro.js |
| restorePro | 34970 | 5 | — | 0540-pro.js |
| proChanged | 34976 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34992 | 30 | — | 0550-export.js |
| plainNumber | 35027 | 4 | — | 0550-export.js |
| clearHistImport | 35039 | 4 | histImport | 0550-export.js |
| importHistory | 35043 | 6 | histImport | 0550-export.js |
| csvContext | 35064 | 6 | — | 0550-export.js |
| readContext | 35070 | 13 | — | 0550-export.js |
| mapSnapshot | 35083 | 1 | — | 0550-export.js |
| fitFormOk | 35088 | 1 | — | 0550-export.js |
| histArith | 35094 | 28 | — | 0550-export.js |
| histValueOk | 35122 | 1 | — | 0550-export.js |
| histDec | 35130 | 1 | — | 0550-export.js |
| histKindCell | 35138 | 1 | — | 0550-export.js |
| histValueCell | 35145 | 1 | — | 0550-export.js |
| histSolFits | 35148 | 9 | — | 0550-export.js |
| histValueFits | 35160 | 21 | — | 0550-export.js |
| histToolFromFile | 35185 | 15 | — | 0550-export.js |
| histKeyExpr | 35201 | 1 | — | 0550-export.js |
| histFromComma | 35203 | 7 | — | 0550-export.js |
| histFromFile | 35214 | 6 | — | 0550-export.js |
| histExprFromFile | 35223 | 4 | — | 0550-export.js |
| histMinute | 35229 | 1 | — | 0550-export.js |
| histFileSame | 35242 | 23 | — | 0550-export.js |
| histAnswerKey | 35268 | 6 | — | 0550-export.js |
| histSameLine | 35277 | 2 | — | 0550-export.js |
| renumberRead | 35283 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35298 | 6 | — | 0550-export.js |
| parseHistoryFile | 35305 | 91 | — | 0550-export.js |
| histCsvKey | 35421 | 1 | — | 0550-export.js |
| readHistoryFile | 35430 | 85 | histPinned | 0550-export.js |
| historyFileText | 35519 | 1 | — | 0550-export.js |
| exportHistory | 35522 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35553 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35558 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35566 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35576 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35582 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35591 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35609 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35639 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35662 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35669 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35704 | 7 | — | 0570-back-pause.js |
| resetKeys | 35715 | 5 | — | 0570-back-pause.js |
| resetSheet | 35720 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35745 | 12 | — | 0570-back-pause.js |
| undoReady | 35759 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35763 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35765 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35768 | 7 | — | 0570-back-pause.js |
| resetAll | 35775 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35805 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35814 | 23 | — | 0570-back-pause.js |
| defsOf | 35837 | 1 | — | 0570-back-pause.js |
| namesGone | 35839 | 10 | — | 0570-back-pause.js |
| putBackLater | 35852 | 7 | — | 0570-back-pause.js |
| lostSheet | 35861 | 10 | — | 0570-back-pause.js |
| resetUndo | 35871 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35932 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35941 | 4 | — | 0570-back-pause.js |
| plainObj | 35945 | 1 | — | 0570-back-pause.js |
| keptInner | 35947 | 1 | — | 0570-back-pause.js |
| nameOk | 35949 | 1 | — | 0570-back-pause.js |
| textOk | 35950 | 1 | — | 0570-back-pause.js |
| defVarOk | 35951 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35952 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35955 | 2 | — | 0570-back-pause.js |
| backupValue | 35958 | 56 | — | 0570-back-pause.js |
| backupCheck | 36017 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36066 | 4 | — | 0570-back-pause.js |
| utf8Size | 36091 | 10 | — | 0570-back-pause.js |
| megabytes | 36101 | 1 | — | 0570-back-pause.js |
| groupedInt | 36102 | 1 | — | 0570-back-pause.js |
| backupOver | 36104 | 35 | — | 0570-back-pause.js |
| backupData | 36140 | 24 | — | 0570-back-pause.js |
| backupExport | 36164 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36201 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36215 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36233 | 13 | — | 0570-back-pause.js |
| backupArrived | 36247 | 7 | — | 0570-back-pause.js |
| backupSheet | 36255 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36285 | 1 | — | 0570-back-pause.js |
| defineEach | 36287 | 12 | — | 0570-back-pause.js |
| backupApply | 36299 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36350 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36351 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36384 | 3 | — | 0580-boot.js |
| activeSkin | 36387 | 1 | — | 0580-boot.js |
| skinFace | 36389 | 6 | — | 0580-boot.js |
| openSettingAt | 36396 | 8 | — | 0580-boot.js |
| openThemes | 36405 | 5 | — | 0580-boot.js |
| closeSkinTip | 36415 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36416 | 21 | skinTip | 0580-boot.js |
| tellBars | 36440 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36450 | 7 | — | 0580-boot.js |
| addKeyHint | 36458 | 4 | — | 0580-boot.js |
| syncKeyHints | 36462 | 6 | — | 0580-boot.js |
| fitKeyHints | 36470 | 13 | — | 0580-boot.js |
| applyTheme | 36484 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36515 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36539 | 20 | — | 0580-boot.js |
| chooseLanguage | 36562 | 5 | — | 0580-boot.js |
| langAutoLabel | 36568 | 5 | — | 0580-boot.js |
| langAutoNote | 36573 | 1 | — | 0580-boot.js |
| setLanguage | 36574 | 25 | — | 0580-boot.js |
| boot | 36623 | 28 | — | 0580-boot.js |
| startupMark | 36656 | 8 | — | 0580-boot.js |
| startEngine | 36664 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
