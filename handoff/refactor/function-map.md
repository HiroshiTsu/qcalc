# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,811、ページの関数の一番上の関数 1,698、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23719 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31759 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30790 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25135 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5473 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23463 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26577 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32515 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28616 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14226 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35260 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17183 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25790 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22548 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9350 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19856 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33567 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21541 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20626 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17406 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22340 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11760 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30390 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26946 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33316 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16926 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17969 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4929 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16678 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14929 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11928 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28850 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11091 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27127 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8467 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27256 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30663 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12975 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37439 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5422 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5422 | 3 | 2 | commit, commitWork |
| skinTip | 37504 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5422 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12366 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12975 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36142 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 28042 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35656 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5422 | 2 | 1 | commitWork |
| flashTimer | 5766 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansAgain | 1721 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1744 | 6 | — | 0070-history.js |
| ansNowAt | 1751 | 6 | — | 0070-history.js |
| toAsk | 1772 | 1 | — | 0070-history.js |
| askUses | 1773 | 16 | — | 0070-history.js |
| saveHistoryNow | 1790 | 1 | — | 0070-history.js |
| trimHistory | 1793 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1852 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1858 | 1 | — | 0080-elements-1.js |
| histUser | 1859 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1860 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1886 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1901 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1912 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1934 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1940 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1959 | 1 | — | 0080-elements-1.js |
| pinchApply | 1962 | 9 | — | 0080-elements-1.js |
| freezeLong | 1975 | 9 | — | 0080-elements-1.js |
| thawLong | 1984 | 1 | — | 0080-elements-1.js |
| bindPinch | 1985 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2095 | 1 | — | 0080-elements-1.js |
| makeKey | 2134 | 46 | — | 0080-elements-1.js |
| bindPress | 2183 | 25 | — | 0080-elements-1.js |
| openVarPop | 2211 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2223 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2229 | 1 | — | 0080-elements-1.js |
| symPage | 2233 | 23 | — | 0080-elements-1.js |
| symFields | 2257 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 16 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2826 | 34 | — | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3347 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3348 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3382 | 1 | — | 0086-key-modes.js |
| kmParen | 3384 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3390 | 5 | — | 0086-key-modes.js |
| kmBuild | 3395 | 12 | — | 0086-key-modes.js |
| kmTitle | 3407 | 1 | — | 0086-key-modes.js |
| kmChoose | 3408 | 5 | — | 0086-key-modes.js |
| kmSet | 3413 | 4 | — | 0086-key-modes.js |
| kmSync | 3418 | 22 | — | 0086-key-modes.js |
| kmLeave | 3441 | 1 | — | 0086-key-modes.js |
| focusExpr | 3442 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 17 | — | 0090-elements-2.js |
| isOpen | 3595 | 1 | — | 0090-elements-2.js |
| updateMathView | 3599 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3632 | 9 | — | 0090-elements-2.js |
| mathMarks | 3644 | 9 | — | 0090-elements-2.js |
| naturalSource | 3657 | 8 | — | 0090-elements-2.js |
| revealAt | 3665 | 10 | — | 0090-elements-2.js |
| revealIn | 3676 | 5 | — | 0090-elements-2.js |
| inputNotes | 3713 | 75 | — | 0090-elements-2.js |
| withNotes | 3790 | 10 | — | 0090-elements-2.js |
| previewFor | 3802 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3827 | 9 | — | 0090-elements-2.js |
| previewRefs | 3839 | 9 | — | 0090-elements-2.js |
| runPreview | 3848 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3885 | 16 | — | 0090-elements-2.js |
| resultOf | 3903 | 1 | — | 0090-elements-2.js |
| shownText | 3904 | 6 | — | 0090-elements-2.js |
| displayResult | 3910 | 6 | — | 0090-elements-2.js |
| copyResultText | 3918 | 5 | — | 0090-elements-2.js |
| latexOf | 3926 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3960 | 20 | — | 0090-elements-2.js |
| ungroupText | 3982 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3988 | 4 | — | 0090-elements-2.js |
| resultText | 3992 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4003 | 40 | — | 0090-elements-2.js |
| supText | 4056 | 1 | — | 0090-elements-2.js |
| topApprox | 4058 | 13 | — | 0090-elements-2.js |
| resultLines | 4072 | 7 | — | 0090-elements-2.js |
| hasUnits | 4080 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4086 | 7 | — | 0090-elements-2.js |
| numberNodes | 4096 | 41 | — | 0090-elements-2.js |
| plainInto | 4138 | 14 | — | 0090-elements-2.js |
| groupText | 4158 | 14 | — | 0090-elements-2.js |
| mathWords | 4176 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4240 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4271 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4308 | 7 | — | 0090-elements-2.js |
| showResult | 4315 | 20 | — | 0090-elements-2.js |
| showReply | 4335 | 1 | — | 0090-elements-2.js |
| fitLines | 4338 | 33 | — | 0090-elements-2.js |
| isMathWord | 4374 | 1 | — | 0090-elements-2.js |
| mathResult | 4377 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4588 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4589 | 6 | — | 0090-elements-2.js |
| argName | 4675 | 8 | — | 0090-elements-2.js |
| argNames | 4683 | 1 | — | 0090-elements-2.js |
| kindText | 4684 | 7 | — | 0090-elements-2.js |
| localMessage | 4693 | 16 | — | 0090-elements-2.js |
| sayable | 4717 | 1 | — | 0090-elements-2.js |
| POLE | 4718 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4719 | 1 | — | 0090-elements-2.js |
| typedCall | 4721 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4725 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4736 | 1 | — | 0100-giac-1.js |
| casKind | 4740 | 4 | — | 0100-giac-1.js |
| lateReply | 4744 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4746 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4757 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4758 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4768 | 7 | — | 0100-giac-1.js |
| casHint | 4776 | 13 | — | 0100-giac-1.js |
| casLoad | 4792 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4796 | 9 | — | 0100-giac-1.js |
| casFailText | 4807 | 1 | — | 0100-giac-1.js |
| casPlain | 4814 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4815 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4820 | 6 | — | 0100-giac-1.js |
| casChecks | 4829 | 1 | — | 0100-giac-1.js |
| casSame | 4830 | 1 | — | 0100-giac-1.js |
| casClose | 4830 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4831 | 1 | — | 0100-giac-1.js |
| casCheck | 4831 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4838 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4868 | 21 | — | 0100-giac-1.js |
| casAngled | 4894 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4900 | 16 | — | 0100-giac-1.js |
| casSigned | 4919 | 9 | — | 0100-giac-1.js |
| casTry | 4929 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5077 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5100 | 64 | — | 0100-giac-1.js |
| whyNone | 5165 | 6 | — | 0100-giac-1.js |
| topArgs | 5172 | 10 | — | 0100-giac-1.js |
| orderNote | 5184 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5187 | 1 | — | 0100-giac-1.js |
| engineForm | 5188 | 1 | — | 0100-giac-1.js |
| exactAgain | 5199 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5210 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5248 | 15 | — | 0100-giac-1.js |
| quantityName | 5263 | 1 | — | 0100-giac-1.js |
| dimText | 5265 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5277 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5282 | 25 | — | 0100-giac-1.js |
| showPreview | 5315 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5327 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5328 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5329 | 36 | — | 0100-giac-1.js |
| inchHint | 5368 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5379 | 1 | — | 0100-giac-1.js |
| symbolNote | 5382 | 21 | — | 0100-giac-1.js |
| inchNote | 5403 | 11 | — | 0100-giac-1.js |
| cutMessage | 5415 | 6 | — | 0100-giac-1.js |
| later | 5435 | 1 | — | 0100-giac-1.js |
| commit | 5450 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5470 | 3 | — | 0100-giac-1.js |
| commitWork | 5473 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5758 | 1 | — | 0100-giac-1.js |
| keptStale | 5759 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5763 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5767 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5777 | 12 | — | 0100-giac-1.js |
| keepLine | 5789 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5830 | 20 | — | 0100-giac-1.js |
| releaseKept | 5852 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5884 | 1 | — | 0100-giac-1.js |
| keptCut | 5891 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5942 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5967 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5995 | 16 | — | 0100-giac-1.js |
| definitionMade | 6011 | 26 | — | 0100-giac-1.js |
| setInput | 6037 | 12 | — | 0100-giac-1.js |
| hasAns | 6055 | 1 | — | 0110-giac-2.js |
| ansResolved | 6056 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6077 | 7 | — | 0110-giac-2.js |
| announce | 6109 | 7 | — | 0110-giac-2.js |
| formBoxes | 6142 | 1 | — | 0110-giac-2.js |
| cfRow | 6144 | 1 | — | 0110-giac-2.js |
| cfCol | 6145 | 1 | — | 0110-giac-2.js |
| cfOp | 6146 | 1 | — | 0110-giac-2.js |
| cfBig | 6147 | 1 | — | 0110-giac-2.js |
| cfT | 6148 | 1 | — | 0110-giac-2.js |
| cfLbl | 6149 | 1 | — | 0110-giac-2.js |
| textWidth | 6249 | 1 | — | 0110-giac-2.js |
| cfTeX | 6251 | 1 | — | 0110-giac-2.js |
| renderTeX | 6252 | 4 | — | 0110-giac-2.js |
| scanBox | 6260 | 11 | — | 0110-giac-2.js |
| boxText | 6272 | 5 | — | 0110-giac-2.js |
| asUnknown | 6280 | 5 | — | 0110-giac-2.js |
| formUnknown | 6288 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6290 | 9 | — | 0110-giac-2.js |
| formVar | 6300 | 5 | — | 0110-giac-2.js |
| formValue | 6305 | 10 | — | 0110-giac-2.js |
| eqNames | 6316 | 4 | — | 0110-giac-2.js |
| countEq | 6320 | 1 | — | 0110-giac-2.js |
| formProblems | 6322 | 36 | — | 0110-giac-2.js |
| formMissing | 6359 | 9 | — | 0110-giac-2.js |
| openForm | 6369 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6492 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6554 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6578 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6628 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6632 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6667 | 7 | — | 0110-giac-2.js |
| showCellPos | 6674 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6679 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6708 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6718 | 1 | — | 0110-giac-2.js |
| buildEquations | 6719 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6753 | 2 | — | 0110-giac-2.js |
| removeEquation | 6755 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6766 | 6 | — | 0110-giac-2.js |
| eqSide | 6773 | 5 | — | 0110-giac-2.js |
| solveExpr | 6778 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6792 | 4 | — | 0110-giac-2.js |
| closeForm | 6796 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6808 | 4 | — | 0110-giac-2.js |
| focusBox | 6815 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6824 | 11 | — | 0110-giac-2.js |
| formEnter | 6838 | 17 | — | 0110-giac-2.js |
| formChanged | 6855 | 68 | — | 0110-giac-2.js |
| revealResult | 6927 | 14 | — | 0110-giac-2.js |
| formInsert | 6942 | 17 | — | 0110-giac-2.js |
| formCalculate | 6959 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6992 | 8 | — | 0110-giac-2.js |
| formRestore | 7000 | 8 | — | 0110-giac-2.js |
| formRemember | 7009 | 19 | — | 0110-giac-2.js |
| keepDraft | 7031 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7036 | 5 | — | 0110-giac-2.js |
| formStep | 7042 | 14 | — | 0110-giac-2.js |
| formClear | 7056 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7067 | 23 | — | 0110-giac-2.js |
| matrixCells | 7091 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7101 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7114 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7131 | 11 | — | 0110-giac-2.js |
| pasteValue | 7144 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7152 | 10 | — | 0110-giac-2.js |
| pastedValues | 7163 | 12 | — | 0110-giac-2.js |
| pasteText | 7177 | 6 | — | 0110-giac-2.js |
| clipApi | 7186 | 1 | — | 0110-giac-2.js |
| clipShow | 7189 | 4 | — | 0110-giac-2.js |
| clipLook | 7193 | 8 | — | 0110-giac-2.js |
| clipPaste | 7201 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7214 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7281 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7290 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7319 | 27 | — | 0110-giac-2.js |
| parseBlock | 7346 | 17 | — | 0110-giac-2.js |
| formPaste | 7363 | 42 | — | 0110-giac-2.js |
| splitTop | 7407 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7418 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7461 | 9 | — | 0110-giac-2.js |
| hasX | 7476 | 1 | — | 0110-giac-2.js |
| r6 | 7477 | 1 | — | 0110-giac-2.js |
| eqVars | 7478 | 4 | — | 0110-giac-2.js |
| formGraphable | 7482 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7502 | 12 | — | 0110-giac-2.js |
| around | 7514 | 1 | — | 0110-giac-2.js |
| pairText | 7515 | 1 | — | 0110-giac-2.js |
| formGraph | 7516 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7600 | 11 | — | 0120-giac-3.js |
| plotSystem | 7612 | 15 | — | 0120-giac-3.js |
| matrixRows | 7638 | 15 | — | 0120-giac-3.js |
| graphRoute | 7653 | 39 | — | 0120-giac-3.js |
| graphOf | 7692 | 23 | — | 0120-giac-3.js |
| graphLabel | 7716 | 2 | — | 0120-giac-3.js |
| plottable | 7723 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7732 | 1 | — | 0120-giac-3.js |
| beforeClose | 7734 | 4 | — | 0120-giac-3.js |
| selectBox | 7740 | 17 | — | 0120-giac-3.js |
| firstPart | 7759 | 1 | — | 0120-giac-3.js |
| referenceParts | 7773 | 1 | — | 0120-giac-3.js |
| referenceText | 7774 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7775 | 1 | — | 0120-giac-3.js |
| lineRefs | 7777 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7778 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7805 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7826 | 22 | — | 0120-giac-3.js |
| putAns | 7852 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7863 | 1 | — | 0120-giac-3.js |
| isOwnName | 7874 | 1 | — | 0120-giac-3.js |
| ansApart | 7875 | 1 | — | 0120-giac-3.js |
| ansFixed | 7876 | 12 | — | 0120-giac-3.js |
| ansNot | 7888 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7902 | 1 | — | 0120-giac-3.js |
| hasConstant | 7935 | 4 | — | 0120-giac-3.js |
| rowValue | 7940 | 9 | — | 0120-giac-3.js |
| insertText | 7952 | 1 | — | 0120-giac-3.js |
| wrapValue | 7953 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7956 | 7 | — | 0120-giac-3.js |
| roundHowText | 7964 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7970 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7976 | 1 | — | 0120-giac-3.js |
| sureZeros | 7981 | 5 | — | 0120-giac-3.js |
| farFrom | 7987 | 8 | — | 0120-giac-3.js |
| halfUlp | 7996 | 1 | — | 0120-giac-3.js |
| keptValue | 8004 | 9 | — | 0120-giac-3.js |
| applyUnc | 8015 | 1 | — | 0120-giac-3.js |
| settlePM | 8020 | 1 | — | 0120-giac-3.js |
| settleUnc | 8025 | 23 | — | 0120-giac-3.js |
| pmRight | 8065 | 1 | — | 0120-giac-3.js |
| lossKind | 8066 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8081 | 1 | — | 0120-giac-3.js |
| lossFound | 8085 | 18 | — | 0120-giac-3.js |
| settleLoss | 8105 | 35 | — | 0120-giac-3.js |
| lossPreview | 8142 | 6 | — | 0120-giac-3.js |
| decParts | 8150 | 1 | — | 0120-giac-3.js |
| sigDigits | 8152 | 1 | — | 0120-giac-3.js |
| roundSig | 8154 | 1 | — | 0120-giac-3.js |
| decAgree | 8156 | 1 | — | 0120-giac-3.js |
| curPrecision | 8158 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8162 | 1 | — | 0120-giac-3.js |
| ansBack | 8178 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8196 | 1 | — | 0120-giac-3.js |
| bigGet | 8202 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8205 | 1 | — | 0120-giac-3.js |
| bigTried | 8206 | 1 | — | 0120-giac-3.js |
| hpGet | 8207 | 1 | — | 0120-giac-3.js |
| selUnc | 8211 | 5 | — | 0120-giac-3.js |
| lineUsable | 8217 | 1 | — | 0120-giac-3.js |
| refApprox | 8219 | 7 | — | 0120-giac-3.js |
| refineRefs | 8230 | 36 | — | 0120-giac-3.js |
| askExact | 8272 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8280 | 10 | — | 0120-giac-3.js |
| knowSure | 8292 | 26 | — | 0120-giac-3.js |
| sureRefs | 8319 | 6 | — | 0120-giac-3.js |
| lineAgain | 8330 | 1 | — | 0120-giac-3.js |
| ungrouped | 8331 | 1 | — | 0120-giac-3.js |
| bigExact | 8332 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8373 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8385 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8391 | 4 | — | 0120-giac-3.js |
| insertResult | 8396 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8434 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8443 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8445 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8451 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8452 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8460 | 1 | — | 0120-giac-3.js |
| renderHistory | 8468 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8507 | 4 | — | 0120-giac-3.js |
| drawOlder | 8511 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8526 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8530 | 12 | — | 0120-giac-3.js |
| historyItem | 8543 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8606 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8632 | 16 | — | 0120-giac-3.js |
| oneItems | 8655 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8656 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8657 | 11 | — | 0120-giac-3.js |
| oneLines | 8668 | 14 | — | 0120-giac-3.js |
| edgeFade | 8684 | 6 | — | 0120-giac-3.js |
| fadeSel | 8694 | 1 | — | 0120-giac-3.js |
| fadesIn | 8695 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8708 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8720 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8751 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8803 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8804 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8812 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8847 | 1 | — | 0120-giac-3.js |
| historyMenu | 8848 | 93 | — | 0120-giac-3.js |
| functionOfX | 8944 | 8 | — | 0120-giac-3.js |
| outerParens | 8953 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8972 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9031 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9041 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9051 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9064 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9068 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9080 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9082 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9095 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9098 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9118 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9124 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9125 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9132 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9162 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9163 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9167 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9185 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9303 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9350 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9541 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9603 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9638 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9659 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10773 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10787 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10790 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10796 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10797 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10814 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10818 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10819 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10831 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10841 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10903 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10943 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11075 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11117 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11124 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11125 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11137 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11138 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11139 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11140 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11146 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11172 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11183 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11197 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11263 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11305 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11314 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11323 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11332 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11342 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11358 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11367 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11383 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11388 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11400 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11401 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11403 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11406 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11412 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11425 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11426 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11428 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11435 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11453 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11464 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11469 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11483 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11499 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11506 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11514 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11515 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11564 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11566 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11610 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11628 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11636 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11657 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11658 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11671 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11687 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11721 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11735 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11742 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11743 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11755 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11760 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11920 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11930 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11948 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11957 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11978 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11984 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12005 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12011 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12021 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12036 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12068 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12073 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12112 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12142 | 4 | — | 0150-a-line-of-the.js |
| layers | 12146 | 17 | — | 0150-a-line-of-the.js |
| panel | 12165 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12210 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12285 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12293 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12310 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12367 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12372 | 14 | — | 0160-examples.js |
| runStarter | 12386 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12396 | 1 | — | 0160-examples.js |
| useExample | 12538 | 5 | — | 0160-examples.js |
| openExamples | 12543 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12577 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12617 | 7 | — | 0170-catalogs.js |
| catName | 12661 | 1 | — | 0170-catalogs.js |
| openCatalog | 12814 | 68 | — | 0170-catalogs.js |
| localName | 12887 | 8 | — | 0170-catalogs.js |
| catalogRow | 12895 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12935 | 6 | — | 0170-catalogs.js |
| argSep | 12943 | 1 | — | 0170-catalogs.js |
| syntaxText | 12944 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12955 | 4 | — | 0170-catalogs.js |
| useItem | 12959 | 5 | — | 0170-catalogs.js |
| unitText | 13001 | 5 | — | 0170-catalogs.js |
| loadSugData | 13006 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13013 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13041 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13057 | 15 | — | 0170-catalogs.js |
| unitsIn | 13074 | 14 | — | 0170-catalogs.js |
| unitNote | 13088 | 1 | — | 0170-catalogs.js |
| conversionChips | 13127 | 13 | — | 0170-catalogs.js |
| nameChips | 13142 | 40 | — | 0170-catalogs.js |
| unitCategory | 13183 | 4 | — | 0170-catalogs.js |
| showSuggest | 13187 | 11 | — | 0170-catalogs.js |
| applySuggest | 13199 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13226 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13268 | 62 | — | 0170-catalogs.js |
| argContext | 13336 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13354 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13391 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13423 | 1 | — | 0180-plot.js |
| topParts | 13425 | 12 | — | 0180-plot.js |
| topEquals | 13438 | 9 | — | 0180-plot.js |
| polarText | 13448 | 1 | — | 0180-plot.js |
| lineItems | 13450 | 28 | — | 0180-plot.js |
| equal2dKey | 13482 | 1 | — | 0180-plot.js |
| equal2dFor | 13483 | 9 | — | 0180-plot.js |
| plotItems | 13492 | 7 | — | 0180-plot.js |
| itemDefines | 13502 | 1 | — | 0180-plot.js |
| boxKind | 13517 | 1 | — | 0180-plot.js |
| tRange | 13519 | 1 | — | 0180-plot.js |
| sampleCurve | 13521 | 28 | — | 0180-plot.js |
| marchCells | 13551 | 48 | — | 0180-plot.js |
| gridAxis | 13599 | 1 | — | 0180-plot.js |
| computeImplicit | 13601 | 50 | — | 0180-plot.js |
| implicitWindow | 13652 | 8 | — | 0180-plot.js |
| shownExpr | 13663 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13675 | 1 | — | 0190-sliders.js |
| fkLetters | 13678 | 4 | — | 0190-sliders.js |
| sliderLetters | 13682 | 10 | — | 0190-sliders.js |
| withSliders | 13693 | 4 | — | 0190-sliders.js |
| sliderOf | 13700 | 9 | — | 0190-sliders.js |
| sliderSet | 13709 | 5 | — | 0190-sliders.js |
| sliderValues | 13714 | 5 | — | 0190-sliders.js |
| sliderShown | 13719 | 1 | — | 0190-sliders.js |
| sliderBox | 13722 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13850 | 22 | — | 0190-sliders.js |
| sliderGif | 13874 | 39 | — | 0190-sliders.js |
| frameWithBand | 13914 | 12 | — | 0190-sliders.js |
| closedCurve | 13928 | 6 | — | 0190-sliders.js |
| selfCrossings | 13940 | 35 | — | 0190-sliders.js |
| crossesItself | 13975 | 38 | — | 0190-sliders.js |
| polarCover | 14022 | 40 | — | 0190-sliders.js |
| overlapShare | 14062 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14102 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14133 | 1 | — | 0190-sliders.js |
| curveValue | 14134 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14152 | 23 | — | 0190-sliders.js |
| computeCurves | 14175 | 12 | — | 0190-sliders.js |
| curvesBox | 14188 | 8 | — | 0190-sliders.js |
| drawCurves | 14196 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14216 | 10 | — | 0190-sliders.js |
| openPlot | 14226 | 212 | — | 0190-sliders.js |
| openPlotWith | 14446 | 30 | — | 0190-sliders.js |
| askEngine | 14481 | 4 | — | 0190-sliders.js |
| askNumber | 14490 | 4 | — | 0190-sliders.js |
| askText | 14496 | 1 | — | 0190-sliders.js |
| withoutC | 14500 | 8 | — | 0190-sliders.js |
| applyPending | 14509 | 45 | — | 0190-sliders.js |
| compute | 14554 | 98 | — | 0190-sliders.js |
| autoView | 14652 | 50 | — | 0190-sliders.js |
| ctlRoom | 14703 | 4 | — | 0190-sliders.js |
| withoutRoom | 14708 | 5 | — | 0190-sliders.js |
| gifRoom | 14714 | 5 | — | 0190-sliders.js |
| niceStep | 14719 | 6 | — | 0190-sliders.js |
| fmt | 14726 | 7 | — | 0190-sliders.js |
| gridValues | 14735 | 8 | — | 0190-sliders.js |
| viewOk | 14744 | 4 | — | 0190-sliders.js |
| draw | 14748 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14859 | 27 | — | 0190-sliders.js |
| shortValue | 14888 | 10 | — | 0190-sliders.js |
| zoom | 14898 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14929 | 134 | — | 0190-sliders.js |
| showPoint | 15063 | 22 | — | 0190-sliders.js |
| setItems | 15086 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15118 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15166 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15167 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15172 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15188 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15192 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15193 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15208 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15237 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15247 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15268 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15331 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15342 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15353 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15363 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15389 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15405 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15426 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15440 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15459 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15479 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15492 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15521 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15526 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15549 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15569 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15592 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15598 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15605 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15624 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15655 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15667 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15680 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15682 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15687 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15693 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15694 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15696 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15697 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15704 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15715 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15743 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15811 | 62 | — | 0230-area.js |
| syncAreaBox | 15874 | 8 | — | 0230-area.js |
| setAreaOpen | 15884 | 11 | — | 0230-area.js |
| revToggled | 15897 | 11 | — | 0230-area.js |
| revFailed | 15916 | 6 | — | 0230-area.js |
| revLit | 15922 | 1 | — | 0230-area.js |
| revTo3d | 15923 | 25 | — | 0230-area.js |
| revHint | 15950 | 13 | — | 0230-area.js |
| revReady | 15965 | 7 | — | 0230-area.js |
| buildShapes | 15976 | 27 | — | 0230-area.js |
| buildShapes2d | 16003 | 1 | — | 0230-area.js |
| drawShape2d | 16006 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16018 | 23 | — | 0230-area.js |
| areaG | 16041 | 1 | — | 0230-area.js |
| areaTyped | 16045 | 1 | — | 0230-area.js |
| areaPairChanged | 16046 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16118 | 16 | — | 0230-area.js |
| findCrossings | 16138 | 35 | — | 0230-area.js |
| crossingsOver | 16176 | 12 | — | 0230-area.js |
| niceNumber | 16190 | 14 | — | 0230-area.js |
| short | 16204 | 1 | — | 0230-area.js |
| splitRoots | 16206 | 8 | — | 0230-area.js |
| computeArea | 16217 | 11 | — | 0230-area.js |
| areaNotDrawn | 16229 | 10 | — | 0230-area.js |
| areaKey | 16240 | 4 | — | 0230-area.js |
| showAreaMode | 16244 | 7 | — | 0230-area.js |
| setAreaMode | 16251 | 11 | — | 0230-area.js |
| revealArea | 16263 | 9 | — | 0230-area.js |
| computeAreaOnly | 16273 | 75 | — | 0230-area.js |
| seriesY | 16350 | 11 | — | 0230-area.js |
| drawArea | 16361 | 88 | — | 0230-area.js |
| fmtK | 16450 | 5 | — | 0230-area.js |
| revState | 16456 | 4 | — | 0230-area.js |
| revUndoable | 16460 | 12 | — | 0230-area.js |
| revRestore | 16472 | 7 | — | 0230-area.js |
| revOpen | 16480 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16499 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16500 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16502 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16507 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16519 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16522 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16537 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16571 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16578 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16586 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16607 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16617 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16621 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16676 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16678 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16816 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16843 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16926 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17072 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17104 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17117 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17133 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17134 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17136 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17148 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17161 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17168 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17172 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17183 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17389 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17406 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17571 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17589 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17592 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17616 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17636 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17643 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17668 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17681 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17747 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17860 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17895 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17908 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17938 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17960 | 1 | — | 0260-volume.js |
| shapeTo3d | 17962 | 7 | — | 0260-volume.js |
| buildVolume3d | 17969 | 143 | — | 0260-volume.js |
| volumeAuto | 18114 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18126 | 6 | — | 0260-volume.js |
| drawSphere | 18134 | 26 | — | 0260-volume.js |
| clearVolume | 18161 | 8 | — | 0260-volume.js |
| setVolumeShade | 18171 | 15 | — | 0260-volume.js |
| solidNow | 18194 | 7 | — | 0260-volume.js |
| showSolidValues | 18201 | 17 | — | 0260-volume.js |
| solidRefresh | 18219 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18224 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18231 | 30 | — | 0260-volume.js |
| volumeSetup | 18262 | 10 | — | 0260-volume.js |
| realRegion | 18282 | 10 | — | 0260-volume.js |
| findRealRegion | 18292 | 58 | — | 0260-volume.js |
| signChanges | 18351 | 9 | — | 0260-volume.js |
| polar | 18360 | 1 | — | 0260-volume.js |
| regionExpr | 18363 | 6 | — | 0260-volume.js |
| regionNumeric | 18371 | 10 | — | 0260-volume.js |
| regionDigits | 18382 | 1 | — | 0260-volume.js |
| regionExact | 18388 | 1 | — | 0260-volume.js |
| regionIntegral | 18391 | 9 | — | 0260-volume.js |
| aboutValue | 18401 | 1 | — | 0260-volume.js |
| computeVolume | 18404 | 32 | — | 0260-volume.js |
| encOffer | 18439 | 9 | — | 0260-volume.js |
| computeSurface | 18450 | 64 | — | 0260-volume.js |
| encD | 18537 | 1 | — | 0260-volume.js |
| encGrid | 18539 | 5 | — | 0260-volume.js |
| encParts | 18545 | 22 | — | 0260-volume.js |
| encEdge | 18569 | 14 | — | 0260-volume.js |
| nearSimples | 18584 | 12 | — | 0260-volume.js |
| nearSimple | 18596 | 1 | — | 0260-volume.js |
| shiftSq | 18598 | 1 | — | 0260-volume.js |
| encValues | 18600 | 1 | — | 0260-volume.js |
| encRound | 18602 | 39 | — | 0260-volume.js |
| encRect | 18643 | 33 | — | 0260-volume.js |
| encSum | 18678 | 28 | — | 0260-volume.js |
| encNumeric | 18708 | 6 | — | 0260-volume.js |
| encText | 18715 | 12 | — | 0260-volume.js |
| encExpr | 18729 | 13 | — | 0260-volume.js |
| encIntegral | 18744 | 20 | — | 0260-volume.js |
| encRegion | 18767 | 34 | — | 0260-volume.js |
| computeEnclosed | 18802 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18892 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18893 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18906 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18918 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18939 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18941 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19041 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19114 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19131 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19131 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19133 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19140 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19155 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19163 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19169 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19203 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19213 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19225 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19309 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19315 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19324 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19403 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19405 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19414 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19439 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19470 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19536 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19556 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19569 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19580 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19581 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19587 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19645 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19646 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19646 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19647 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19648 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19649 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19650 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19687 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19701 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19702 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19708 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19732 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19741 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19776 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19783 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19786 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19793 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19811 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19817 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19843 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19850 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19855 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19856 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20044 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20057 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20107 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20115 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20131 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20165 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20183 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20184 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20191 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20197 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20209 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20214 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20229 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20248 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20269 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20319 | 10 | — | 0290-3d-plot-1.js |
| labText | 20330 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20333 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20334 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20345 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20360 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20365 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20384 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20399 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20428 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20430 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20432 | 1 | — | 0290-3d-plot-1.js |
| digits | 20434 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20444 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20448 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20455 | 29 | — | 0290-3d-plot-1.js |
| digText | 20485 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20494 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20496 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20498 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20502 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20514 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20594 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20603 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20619 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20626 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20799 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20826 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20855 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20876 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20888 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20901 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20914 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20972 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20975 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21004 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21082 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21113 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21154 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21199 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21206 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21212 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21221 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21226 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21232 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21233 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21234 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21238 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21239 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21240 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21248 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21300 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21324 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21381 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21411 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21444 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21468 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21475 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21534 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21541 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21752 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21771 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21814 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21817 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21818 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21820 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21824 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21830 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21945 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21994 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22014 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22149 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22162 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22219 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22340 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22505 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22548 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22749 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22770 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22772 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22783 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22802 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22833 | 1 | — | 0310-3d-plot-3.js |
| pp | 22835 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22838 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22845 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22855 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22862 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22900 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22940 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22948 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22955 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22985 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22987 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22994 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23011 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23025 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23100 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23215 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23285 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23314 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23367 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23392 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23451 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23463 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23715 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23719 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24506 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24519 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24540 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24571 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24791 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24792 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24794 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24803 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24804 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24806 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24809 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24810 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24816 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24827 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24828 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24841 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24874 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24888 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24908 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24931 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24955 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24975 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24992 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 24997 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25003 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25017 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25018 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25035 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25061 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25072 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25096 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25109 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25135 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25675 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25681 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25683 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25702 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25760 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25764 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25770 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25778 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25790 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25992 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26054 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26057 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26060 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26061 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26062 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26088 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26095 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26107 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26116 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26136 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26159 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26165 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26169 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26188 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26226 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26270 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26304 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26306 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26307 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26315 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26327 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26340 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26352 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26363 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26382 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26395 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26417 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26424 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26436 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26441 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26486 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26514 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26529 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26577 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26797 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26822 | 14 | — | 0380-user-definitions.js |
| noteNames | 26837 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26856 | 8 | — | 0380-user-definitions.js |
| noArgument | 26865 | 1 | — | 0380-user-definitions.js |
| savedForm | 26867 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26872 | 30 | — | 0380-user-definitions.js |
| renameDef | 26906 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26917 | 5 | — | 0380-user-definitions.js |
| defsNow | 26923 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26929 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26945 | 1 | — | 0380-user-definitions.js |
| openDefs | 26946 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27101 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27109 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27128 | 9 | — | 0390-exchange-rates.js |
| openRates | 27137 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27172 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27182 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27183 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27192 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27203 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27213 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27257 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27278 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27290 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27303 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27316 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27317 | 28 | — | 0400-history-search-selection.js |
| selKey | 27350 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27351 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27375 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27400 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27408 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27437 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27445 | 12 | — | 0400-history-search-selection.js |
| selMore | 27457 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27530 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27535 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27547 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27548 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27564 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27573 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27599 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27625 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27639 | 7 | — | 0410-memory-keys.js |
| showMemory | 27646 | 10 | — | 0410-memory-keys.js |
| memOp | 27662 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27680 | 3 | — | 0410-memory-keys.js |
| memAdd | 27685 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27754 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27771 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27776 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27793 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27803 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27809 | 5 | — | 0420-what-is-new.js |
| closeNews | 27816 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27817 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27873 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27896 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27897 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27900 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27911 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27913 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27942 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27952 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27957 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27966 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28016 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28018 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28034 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28043 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28052 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28070 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28092 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28110 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28119 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28136 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28139 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28145 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28154 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28175 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28200 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28204 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28211 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28232 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28233 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28247 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28253 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28259 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28274 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28378 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28385 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28413 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28419 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28428 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28435 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28442 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28444 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28450 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28455 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28460 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28461 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28462 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28471 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28476 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28487 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28494 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28518 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28521 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28538 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28569 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28576 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28579 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28582 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28586 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28597 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28616 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28835 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28853 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28855 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28863 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28866 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28875 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28882 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28889 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28917 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28918 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28922 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28934 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28948 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29010 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29043 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29131 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29144 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29181 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29183 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29185 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29188 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29195 | 1 | — | 0440-everyday-calculations.js |
| grown | 29198 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29200 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29279 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29281 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29320 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29327 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29329 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29330 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29332 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29332 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29336 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29343 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29343 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29345 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29347 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29351 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29364 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29368 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29373 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29432 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29442 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29452 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29550 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29624 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29673 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29750 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29790 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29796 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29854 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29861 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29863 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29885 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29891 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29937 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29952 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29956 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29962 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29968 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30014 | 1 | — | 0450-conversion.js |
| fuelFrom | 30015 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30018 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30037 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30039 | 5 | — | 0460-statistics-1.js |
| statNum | 30045 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30060 | 5 | — | 0460-statistics-1.js |
| statVal | 30069 | 4 | — | 0460-statistics-1.js |
| statPlain | 30081 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30092 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30104 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30116 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30129 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30136 | 4 | — | 0460-statistics-1.js |
| statMedian | 30146 | 1 | — | 0460-statistics-1.js |
| statSum | 30150 | 5 | — | 0460-statistics-1.js |
| statOne | 30156 | 17 | — | 0460-statistics-1.js |
| allSame | 30176 | 1 | — | 0460-statistics-1.js |
| statLine | 30179 | 17 | — | 0460-statistics-1.js |
| statR2 | 30198 | 10 | — | 0460-statistics-1.js |
| statModels | 30209 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30326 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30339 | 21 | — | 0460-statistics-1.js |
| slipKey | 30388 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30390 | 155 | — | 0460-statistics-1.js |
| importDecode | 30560 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30577 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30598 | 7 | — | 0460-statistics-1.js |
| importParse | 30606 | 33 | — | 0460-statistics-1.js |
| importFailText | 30639 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30650 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30665 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30740 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30764 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30770 | 2 | — | 0460-statistics-1.js |
| noteWord | 30774 | 1 | — | 0460-statistics-1.js |
| noteUses | 30776 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30790 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31464 | 9 | — | 0460-statistics-1.js |
| DISTS | 31474 | 7 | — | 0460-statistics-1.js |
| distCheck | 31483 | 7 | — | 0460-statistics-1.js |
| distPdf | 31491 | 14 | — | 0460-statistics-1.js |
| distMoments | 31526 | 7 | — | 0470-statistics-2.js |
| distRange | 31533 | 8 | — | 0470-statistics-2.js |
| distExpr | 31547 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31564 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31607 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31635 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31651 | 8 | — | 0470-statistics-2.js |
| tickNum | 31659 | 1 | — | 0470-statistics-2.js |
| binStep | 31663 | 10 | — | 0470-statistics-2.js |
| statPoly | 31674 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31695 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31697 | 1 | — | 0470-statistics-2.js |
| statsNow | 31703 | 1 | — | 0470-statistics-2.js |
| statsWith | 31710 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31722 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31745 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31759 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32501 | 5 | — | 0470-statistics-2.js |
| convertPane | 32508 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32515 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32939 | 1 | — | 0480-tools-1.js |
| toolMatches | 32940 | 6 | — | 0480-tools-1.js |
| toolTexts | 32951 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32964 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32973 | 4 | — | 0480-tools-1.js |
| toolMoment | 32982 | 1 | — | 0480-tools-1.js |
| toolCopy | 32983 | 1 | — | 0480-tools-1.js |
| toolKeep | 32984 | 1 | — | 0480-tools-1.js |
| toolMemo | 32986 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32987 | 1 | — | 0480-tools-1.js |
| itApi | 32988 | 8 | — | 0480-tools-1.js |
| loadCAD | 32997 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33003 | 4 | — | 0480-tools-1.js |
| cadApi | 33007 | 12 | — | 0480-tools-1.js |
| openCAD | 33019 | 4 | — | 0480-tools-1.js |
| pickCad | 33025 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33050 | 8 | — | 0480-tools-1.js |
| cadArrived | 33058 | 26 | — | 0480-tools-1.js |
| loadAR | 33085 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33088 | 4 | — | 0480-tools-1.js |
| arApi | 33094 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33101 | 3 | — | 0480-tools-1.js |
| loadTech | 33107 | 4 | — | 0480-tools-1.js |
| jsonOf | 33111 | 1 | — | 0480-tools-1.js |
| techApi | 33112 | 23 | — | 0480-tools-1.js |
| openTech | 33135 | 3 | — | 0480-tools-1.js |
| openToolLine | 33139 | 1 | — | 0480-tools-1.js |
| itKindOf | 33144 | 15 | — | 0480-tools-1.js |
| itWork | 33159 | 4 | — | 0480-tools-1.js |
| itPreview | 33164 | 8 | — | 0480-tools-1.js |
| itCommit | 33173 | 11 | — | 0480-tools-1.js |
| updateItBand | 33187 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33203 | 3 | — | 0480-tools-1.js |
| useTool | 33206 | 11 | — | 0480-tools-1.js |
| toolRow | 33217 | 5 | — | 0480-tools-1.js |
| openTools | 33222 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33288 | 2 | — | 0480-tools-1.js |
| PV | 33291 | 23 | — | 0480-tools-1.js |
| PHYS | 33316 | 144 | — | 0480-tools-1.js |
| sigDigits | 33461 | 8 | — | 0480-tools-1.js |
| sigRound | 33471 | 13 | — | 0480-tools-1.js |
| unitShow | 33485 | 1 | — | 0480-tools-1.js |
| supNum | 33486 | 1 | — | 0480-tools-1.js |
| unitDim | 33489 | 8 | — | 0480-tools-1.js |
| closedExpr | 33500 | 1 | — | 0480-tools-1.js |
| physValue | 33501 | 16 | — | 0480-tools-1.js |
| physParse | 33518 | 6 | — | 0480-tools-1.js |
| physSolve | 33525 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33567 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33762 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33763 | 1 | — | 0480-tools-1.js |
| prRng | 33766 | 5 | — | 0480-tools-1.js |
| prGcd | 33771 | 1 | — | 0480-tools-1.js |
| prQ | 33772 | 1 | — | 0480-tools-1.js |
| prQtext | 33773 | 1 | — | 0480-tools-1.js |
| prPoly | 33776 | 9 | — | 0480-tools-1.js |
| prMake | 33786 | 75 | — | 0480-tools-1.js |
| prSteps | 33862 | 1 | — | 0480-tools-1.js |
| prAsk | 33863 | 6 | — | 0480-tools-1.js |
| prAnswer | 33870 | 8 | — | 0480-tools-1.js |
| prParts | 33879 | 7 | — | 0480-tools-1.js |
| prJudge | 33887 | 23 | — | 0480-tools-1.js |
| prHint | 33911 | 11 | — | 0480-tools-1.js |
| prRedo | 33922 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33923 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33924 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33928 | 2 | — | 0480-tools-1.js |
| prIsIT | 33930 | 1 | — | 0480-tools-1.js |
| prSub | 33931 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33932 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33933 | 76 | — | 0480-tools-1.js |
| prAskIT | 34009 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34035 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34047 | 18 | — | 0480-tools-1.js |
| prHintIT | 34066 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34094 | 32 | — | 0480-tools-1.js |
| itGoName | 34242 | 6 | — | 0490-tools-2.js |
| itGo | 34248 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34253 | 23 | — | 0490-tools-2.js |
| openITIndex | 34276 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34290 | 13 | — | 0490-tools-2.js |
| prPrint | 34303 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34313 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34423 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34507 | 1 | — | 0490-tools-2.js |
| cardOf | 34516 | 1 | — | 0490-tools-2.js |
| levelName | 34517 | 1 | — | 0490-tools-2.js |
| openLearn | 34518 | 30 | — | 0490-tools-2.js |
| cardGraph | 34549 | 37 | — | 0490-tools-2.js |
| cardExample | 34590 | 18 | — | 0490-tools-2.js |
| cardSection | 34608 | 1 | — | 0490-tools-2.js |
| symLearned | 34625 | 1 | — | 0490-tools-2.js |
| symDictInto | 34626 | 25 | — | 0490-tools-2.js |
| symExample | 34655 | 7 | — | 0490-tools-2.js |
| symSlider | 34663 | 28 | — | 0490-tools-2.js |
| openSymCard | 34692 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34719 | 33 | — | 0490-tools-2.js |
| openCard | 34753 | 34 | — | 0490-tools-2.js |
| autoArgs | 34788 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34789 | 27 | — | 0490-tools-2.js |
| keyWhere | 34820 | 8 | — | 0490-tools-2.js |
| howShown | 34828 | 1 | — | 0490-tools-2.js |
| howGo | 34829 | 1 | — | 0490-tools-2.js |
| howRow | 34830 | 9 | — | 0490-tools-2.js |
| cardForLine | 34840 | 24 | — | 0490-tools-2.js |
| cardKeys | 34865 | 1 | — | 0490-tools-2.js |
| cardHow | 34870 | 7 | — | 0490-tools-2.js |
| lsE | 34878 | 1 | — | 0490-tools-2.js |
| lsS | 34879 | 1 | — | 0490-tools-2.js |
| ownText | 34881 | 1 | — | 0490-tools-2.js |
| lessonFill | 34892 | 10 | — | 0490-tools-2.js |
| prHow | 34904 | 1 | — | 0490-tools-2.js |
| unitSheet | 34907 | 10 | — | 0490-tools-2.js |
| newestLine | 34920 | 1 | — | 0490-tools-2.js |
| openToolId | 34921 | 1 | — | 0490-tools-2.js |
| open3dTry | 34922 | 7 | — | 0490-tools-2.js |
| needLine | 34929 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34930 | 36 | — | 0490-tools-2.js |
| openAppCard | 34966 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34985 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34990 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34998 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35010 | 8 | — | 0500-lists.js |
| openLists | 35018 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35042 | 2 | — | 0510-result-actions.js |
| copyActs | 35044 | 1 | — | 0510-result-actions.js |
| valueSheet | 35045 | 6 | — | 0510-result-actions.js |
| resultSheet | 35059 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35072 | 7 | — | 0510-result-actions.js |
| keepResult | 35086 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35260 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35468 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35510 | 1 | — | 0520-settings.js |
| updateChips | 35511 | 12 | — | 0520-settings.js |
| fitBar | 35531 | 6 | — | 0520-settings.js |
| fitEntry | 35556 | 25 | — | 0520-settings.js |
| fieldInSight | 35583 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35593 | 10 | — | 0520-settings.js |
| precisionOther | 35604 | 6 | — | 0520-settings.js |
| cycle | 35610 | 7 | — | 0520-settings.js |
| quickNow | 35621 | 1 | — | 0520-settings.js |
| quickSheet | 35622 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35644 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35666 | 5 | — | 0530-about.js |
| shareApp | 35672 | 6 | — | 0530-about.js |
| sendFeedback | 35680 | 9 | — | 0530-about.js |
| openAbout | 35689 | 51 | — | 0530-about.js |
| loadLicenses | 35741 | 10 | — | 0530-about.js |
| openLicenses | 35751 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35780 | 1 | — | 0540-pro.js |
| proPrompt | 35786 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35823 | 5 | — | 0540-pro.js |
| openTerms | 35831 | 1 | — | 0540-pro.js |
| cautionLine | 35837 | 4 | — | 0540-pro.js |
| joinSentences | 35842 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35847 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35859 | 1 | — | 0540-pro.js |
| PRO_LINE | 35861 | 24 | — | 0540-pro.js |
| PRO_INFO | 35886 | 32 | — | 0540-pro.js |
| proFeatures | 35922 | 7 | — | 0540-pro.js |
| proIco | 35952 | 6 | — | 0540-pro.js |
| freeFeatures | 35959 | 6 | — | 0540-pro.js |
| openPro | 35965 | 7 | — | 0540-pro.js |
| proStrip | 35976 | 18 | — | 0540-pro.js |
| fillPro | 35994 | 78 | — | 0540-pro.js |
| buyPro | 36072 | 4 | — | 0540-pro.js |
| restorePro | 36076 | 5 | — | 0540-pro.js |
| proChanged | 36082 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36098 | 30 | — | 0550-export.js |
| plainNumber | 36133 | 4 | — | 0550-export.js |
| clearHistImport | 36145 | 4 | histImport | 0550-export.js |
| importHistory | 36149 | 6 | histImport | 0550-export.js |
| csvContext | 36170 | 6 | — | 0550-export.js |
| readContext | 36176 | 13 | — | 0550-export.js |
| mapSnapshot | 36189 | 1 | — | 0550-export.js |
| fitFormOk | 36194 | 1 | — | 0550-export.js |
| histArith | 36195 | 1 | — | 0550-export.js |
| histValueOk | 36196 | 1 | — | 0550-export.js |
| saysExact | 36199 | 1 | — | 0550-export.js |
| keptValueOk | 36200 | 1 | — | 0550-export.js |
| histDec | 36208 | 1 | — | 0550-export.js |
| histKindCell | 36216 | 1 | — | 0550-export.js |
| histValueCell | 36224 | 1 | — | 0550-export.js |
| histSolFits | 36227 | 9 | — | 0550-export.js |
| histValueFits | 36239 | 21 | — | 0550-export.js |
| histToolFromFile | 36264 | 15 | — | 0550-export.js |
| exprForm | 36283 | 1 | — | 0550-export.js |
| histKeyExpr | 36284 | 1 | — | 0550-export.js |
| histFromComma | 36286 | 7 | — | 0550-export.js |
| histFromFile | 36297 | 6 | — | 0550-export.js |
| histExprFromFile | 36306 | 4 | — | 0550-export.js |
| histMinute | 36312 | 1 | — | 0550-export.js |
| histFileSame | 36325 | 23 | — | 0550-export.js |
| histAnswerKey | 36351 | 6 | — | 0550-export.js |
| histSameLine | 36360 | 2 | — | 0550-export.js |
| renumberRead | 36366 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36381 | 6 | — | 0550-export.js |
| parseHistoryFile | 36388 | 94 | — | 0550-export.js |
| histCsvKey | 36507 | 1 | — | 0550-export.js |
| readHistoryFile | 36516 | 85 | histPinned | 0550-export.js |
| historyFileText | 36605 | 1 | — | 0550-export.js |
| exportHistory | 36608 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36639 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36644 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36652 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36662 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36668 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36677 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36695 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36725 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36748 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36755 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36792 | 7 | — | 0570-back-pause.js |
| resetKeys | 36803 | 5 | — | 0570-back-pause.js |
| resetSheet | 36808 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36833 | 12 | — | 0570-back-pause.js |
| undoReady | 36847 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36851 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36853 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36856 | 7 | — | 0570-back-pause.js |
| resetAll | 36863 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36893 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36902 | 23 | — | 0570-back-pause.js |
| defsOf | 36925 | 1 | — | 0570-back-pause.js |
| namesGone | 36927 | 10 | — | 0570-back-pause.js |
| putBackLater | 36940 | 7 | — | 0570-back-pause.js |
| lostSheet | 36949 | 10 | — | 0570-back-pause.js |
| resetUndo | 36959 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37020 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37029 | 4 | — | 0570-back-pause.js |
| plainObj | 37033 | 1 | — | 0570-back-pause.js |
| keptInner | 37035 | 1 | — | 0570-back-pause.js |
| nameOk | 37037 | 1 | — | 0570-back-pause.js |
| textOk | 37038 | 1 | — | 0570-back-pause.js |
| defVarOk | 37039 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37040 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37043 | 2 | — | 0570-back-pause.js |
| backupValue | 37046 | 57 | — | 0570-back-pause.js |
| backupCheck | 37106 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37155 | 4 | — | 0570-back-pause.js |
| utf8Size | 37180 | 10 | — | 0570-back-pause.js |
| megabytes | 37190 | 1 | — | 0570-back-pause.js |
| groupedInt | 37191 | 1 | — | 0570-back-pause.js |
| backupOver | 37193 | 35 | — | 0570-back-pause.js |
| backupData | 37229 | 24 | — | 0570-back-pause.js |
| backupExport | 37253 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37290 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37304 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37322 | 13 | — | 0570-back-pause.js |
| backupArrived | 37336 | 7 | — | 0570-back-pause.js |
| backupSheet | 37344 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37374 | 1 | — | 0570-back-pause.js |
| defineEach | 37376 | 13 | — | 0570-back-pause.js |
| backupApply | 37389 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37440 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37441 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37474 | 3 | — | 0580-boot.js |
| activeSkin | 37477 | 1 | — | 0580-boot.js |
| skinFace | 37479 | 6 | — | 0580-boot.js |
| openSettingAt | 37486 | 8 | — | 0580-boot.js |
| openThemes | 37495 | 5 | — | 0580-boot.js |
| closeSkinTip | 37505 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37506 | 21 | skinTip | 0580-boot.js |
| tellBars | 37530 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37540 | 7 | — | 0580-boot.js |
| addKeyHint | 37548 | 4 | — | 0580-boot.js |
| syncKeyHints | 37552 | 6 | — | 0580-boot.js |
| fitKeyHints | 37560 | 13 | — | 0580-boot.js |
| applyTheme | 37574 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37605 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37629 | 19 | — | 0580-boot.js |
| chooseLanguage | 37651 | 5 | — | 0580-boot.js |
| langAutoLabel | 37657 | 5 | — | 0580-boot.js |
| langAutoNote | 37662 | 1 | — | 0580-boot.js |
| setLanguage | 37663 | 25 | — | 0580-boot.js |
| boot | 37712 | 29 | — | 0580-boot.js |
| startupMark | 37746 | 8 | — | 0580-boot.js |
| startEngine | 37754 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
