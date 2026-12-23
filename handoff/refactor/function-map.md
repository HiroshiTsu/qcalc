# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,671、ページの関数の一番上の関数 1,614、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22831 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30674 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29708 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24218 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5192 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22575 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25654 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27584 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13456 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34190 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16385 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24870 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21661 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32435 | 193 | tools | 0480-tools-1.js |
| openWhole | 8908 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18979 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31412 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20654 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19745 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16608 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21453 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29308 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11197 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32188 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17171 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25994 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16130 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15883 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14158 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4689 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11358 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27818 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10638 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26164 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8037 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26292 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29581 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12278 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36299 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5169 | 3 | 2 | commit, commitWork |
| stopping | 5169 | 3 | 2 | commit, commitWork |
| skinTip | 36364 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5169 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11735 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12278 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35011 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3269 | 11 | 1 | startEngine |
| ansNos | 1599 | 9 | 1 | setAnsNos |
| PRO | 1148 | 6 | 1 | proChanged |
| keysFolded | 2256 | 6 | 1 | foldKeys |
| dualKeys | 2212 | 5 | 1 | applyDualKeys |
| histTouching | 1738 | 4 | 1 | histTouchEnd |
| rpnKeys | 2165 | 4 | 1 | buildKeypad |
| digitsSeen | 27021 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34524 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5169 | 2 | 1 | commitWork |
| flashTimer | 5468 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 9 | — | 0050-number-format.js |
| mathSource | 1013 | 13 | — | 0050-number-format.js |
| commaMath | 1027 | 17 | — | 0050-number-format.js |
| decSign | 1045 | 1 | — | 0050-number-format.js |
| digitSpaces | 1057 | 23 | — | 0050-number-format.js |
| groupedRun | 1083 | 11 | — | 0050-number-format.js |
| barsProblem | 1097 | 5 | — | 0050-number-format.js |
| formatProblem | 1103 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1149 | 8 | — | 0060-pro.js |
| proOffered | 1157 | 1 | — | 0060-pro.js |
| hasPro | 1158 | 1 | — | 0060-pro.js |
| proGate | 1229 | 6 | — | 0060-pro.js |
| maxPrecision | 1235 | 1 | — | 0060-pro.js |
| try3dLeft | 1245 | 4 | — | 0060-pro.js |
| can3d | 1249 | 1 | — | 0060-pro.js |
| may3d | 1251 | 1 | — | 0060-pro.js |
| open3dOk | 1253 | 6 | — | 0060-pro.js |
| startTry3d | 1259 | 6 | — | 0060-pro.js |
| endTry3d | 1266 | 7 | — | 0060-pro.js |
| showTry3d | 1273 | 1 | — | 0060-pro.js |
| trycadLeft | 1278 | 1 | — | 0060-pro.js |
| trycadMark | 1282 | 1 | — | 0060-pro.js |
| trycadWasOn | 1283 | 1 | — | 0060-pro.js |
| cadOk | 1284 | 12 | — | 0060-pro.js |
| endTrycad | 1296 | 6 | — | 0060-pro.js |
| left3d | 1304 | 6 | — | 0060-pro.js |
| reviewApi | 1334 | 4 | — | 0060-pro.js |
| reviewRec | 1338 | 1 | — | 0060-pro.js |
| installTime | 1346 | 6 | — | 0060-pro.js |
| reviewWhy | 1353 | 22 | — | 0060-pro.js |
| reviewMoment | 1376 | 6 | — | 0060-pro.js |
| askReview | 1382 | 6 | — | 0060-pro.js |
| reviewNote | 1388 | 1 | — | 0060-pro.js |
| noteUse | 1394 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1399 | 9 | — | 0060-pro.js |
| reviewDone | 1409 | 7 | — | 0060-pro.js |
| decimalsOnly | 1423 | 1 | — | 0060-pro.js |
| optsFor | 1424 | 4 | — | 0060-pro.js |
| addNotes | 1431 | 4 | — | 0060-pro.js |
| exactBeside | 1438 | 4 | — | 0060-pro.js |
| plainerForms | 1442 | 17 | — | 0060-pro.js |
| engineOpts | 1459 | 7 | — | 0060-pro.js |
| timeLimit | 1489 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1507 | 14 | — | 0070-history.js |
| histLineCheck | 1547 | 16 | — | 0070-history.js |
| validAnsNo | 1563 | 1 | — | 0070-history.js |
| histNoOf | 1581 | 1 | — | 0070-history.js |
| numberLines | 1584 | 6 | histNo | 0070-history.js |
| ansSkip | 1598 | 1 | — | 0070-history.js |
| setAnsNos | 1607 | 4 | ansNos | 0070-history.js |
| ansOf | 1613 | 13 | — | 0070-history.js |
| ansFollowHistory | 1628 | 12 | — | 0070-history.js |
| ansNowIndex | 1641 | 6 | — | 0070-history.js |
| ansNowAt | 1648 | 6 | — | 0070-history.js |
| toAsk | 1669 | 1 | — | 0070-history.js |
| askUses | 1670 | 16 | — | 0070-history.js |
| saveHistoryNow | 1687 | 1 | — | 0070-history.js |
| trimHistory | 1690 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1749 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1755 | 1 | — | 0080-elements-1.js |
| histUser | 1756 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1757 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1783 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1798 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1809 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1831 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1837 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1856 | 1 | — | 0080-elements-1.js |
| pinchApply | 1859 | 9 | — | 0080-elements-1.js |
| freezeLong | 1872 | 9 | — | 0080-elements-1.js |
| thawLong | 1881 | 1 | — | 0080-elements-1.js |
| bindPinch | 1882 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1992 | 1 | — | 0080-elements-1.js |
| makeKey | 2031 | 44 | — | 0080-elements-1.js |
| bindPress | 2078 | 26 | — | 0080-elements-1.js |
| openVarPop | 2107 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2121 | 1 | — | 0080-elements-1.js |
| symPage | 2125 | 23 | — | 0080-elements-1.js |
| symFields | 2149 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2166 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2214 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2237 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2238 | 12 | — | 0080-elements-1.js |
| foldKeys | 2257 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2273 | 35 | — | 0080-elements-1.js |
| setPage | 2308 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2321 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2334 | 9 | — | 0080-elements-1.js |
| progOn | 2354 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2355 | 4 | — | 0080-elements-1.js |
| progType | 2360 | 7 | — | 0080-elements-1.js |
| progInt | 2368 | 5 | — | 0080-elements-1.js |
| progParts | 2373 | 11 | — | 0080-elements-1.js |
| progBand | 2385 | 10 | progEl | 0080-elements-1.js |
| progSave | 2395 | 1 | — | 0080-elements-1.js |
| rpnClean | 2411 | 10 | — | 0080-elements-1.js |
| rpnItem | 2422 | 8 | — | 0080-elements-1.js |
| rpnLine | 2431 | 1 | — | 0080-elements-1.js |
| rpnFill | 2433 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2440 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2447 | 1 | — | 0080-elements-1.js |
| rpnSave | 2449 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2450 | 1 | — | 0080-elements-1.js |
| rpnKey | 2454 | 7 | — | 0080-elements-1.js |
| rpnArg | 2464 | 14 | — | 0080-elements-1.js |
| rpnWork | 2481 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2491 | 1 | — | 0080-elements-1.js |
| rpnTake | 2492 | 15 | — | 0080-elements-1.js |
| rpnOp | 2507 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2532 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2543 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2554 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2560 | 7 | — | 0080-elements-1.js |
| rpnShown | 2571 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2584 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2615 | 6 | — | 0080-elements-1.js |
| progRefresh | 2622 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2627 | 37 | — | 0080-elements-1.js |
| offerUndo | 2673 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2678 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2696 | 8 | — | 0080-elements-1.js |
| tgt | 2708 | 1 | — | 0080-elements-1.js |
| targetChanged | 2709 | 1 | — | 0080-elements-1.js |
| boxSelected | 2711 | 1 | — | 0080-elements-1.js |
| insert | 2712 | 32 | — | 0080-elements-1.js |
| naturalKey | 2749 | 17 | — | 0080-elements-1.js |
| naturalMove | 2768 | 11 | — | 0080-elements-1.js |
| mlOn | 2786 | 1 | — | 0080-elements-1.js |
| mlSetup | 2797 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2826 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2828 | 1 | — | 0080-elements-1.js |
| mlFromField | 2831 | 12 | — | 0080-elements-1.js |
| mlChanged | 2844 | 12 | — | 0080-elements-1.js |
| mlWords | 2857 | 5 | — | 0080-elements-1.js |
| mlTeX | 2867 | 15 | — | 0080-elements-1.js |
| mlInsert | 2883 | 11 | — | 0080-elements-1.js |
| mlAction | 2895 | 9 | — | 0080-elements-1.js |
| action | 2904 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2994 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3112 | 14 | — | 0080-elements-1.js |
| autosize | 3126 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3148 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3155 | 15 | — | 0080-elements-1.js |
| revealX | 3170 | 15 | — | 0080-elements-1.js |
| focusExpr | 3185 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3203 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3236 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3252 | 7 | — | 0090-elements-2.js |
| normalizeField | 3259 | 7 | — | 0090-elements-2.js |
| noteField | 3276 | 9 | — | 0090-elements-2.js |
| stepField | 3285 | 13 | — | 0090-elements-2.js |
| syncTyping | 3300 | 1 | — | 0090-elements-2.js |
| exprChanged | 3301 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3322 | 1 | — | 0090-elements-2.js |
| asRead | 3323 | 1 | — | 0090-elements-2.js |
| treeProblem | 3325 | 16 | — | 0090-elements-2.js |
| isOpen | 3342 | 1 | — | 0090-elements-2.js |
| updateMathView | 3346 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3376 | 8 | — | 0090-elements-2.js |
| mathMarks | 3387 | 9 | — | 0090-elements-2.js |
| naturalSource | 3399 | 8 | — | 0090-elements-2.js |
| revealAt | 3407 | 10 | — | 0090-elements-2.js |
| revealIn | 3418 | 5 | — | 0090-elements-2.js |
| inputNotes | 3455 | 74 | — | 0090-elements-2.js |
| withNotes | 3531 | 10 | — | 0090-elements-2.js |
| previewFor | 3543 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3568 | 9 | — | 0090-elements-2.js |
| previewRefs | 3580 | 9 | — | 0090-elements-2.js |
| runPreview | 3589 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3626 | 16 | — | 0090-elements-2.js |
| shownText | 3643 | 6 | — | 0090-elements-2.js |
| displayResult | 3649 | 6 | — | 0090-elements-2.js |
| copyResultText | 3657 | 5 | — | 0090-elements-2.js |
| latexOf | 3665 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3699 | 20 | — | 0090-elements-2.js |
| ungroupText | 3721 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3727 | 4 | — | 0090-elements-2.js |
| resultText | 3731 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3742 | 40 | — | 0090-elements-2.js |
| supText | 3795 | 1 | — | 0090-elements-2.js |
| topApprox | 3797 | 13 | — | 0090-elements-2.js |
| resultLines | 3811 | 7 | — | 0090-elements-2.js |
| hasUnits | 3819 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3825 | 7 | — | 0090-elements-2.js |
| numberNodes | 3835 | 41 | — | 0090-elements-2.js |
| plainInto | 3877 | 14 | — | 0090-elements-2.js |
| groupText | 3897 | 14 | — | 0090-elements-2.js |
| mathWords | 3915 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3979 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4010 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4047 | 7 | — | 0090-elements-2.js |
| showResult | 4054 | 20 | — | 0090-elements-2.js |
| showReply | 4074 | 1 | — | 0090-elements-2.js |
| fitLines | 4077 | 27 | — | 0090-elements-2.js |
| isMathWord | 4107 | 1 | — | 0090-elements-2.js |
| mathResult | 4110 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4250 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4251 | 6 | — | 0090-elements-2.js |
| localMessage | 4257 | 13 | — | 0090-elements-2.js |
| sayable | 4278 | 1 | — | 0090-elements-2.js |
| POLE | 4279 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4280 | 1 | — | 0090-elements-2.js |
| typedCall | 4282 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4286 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4297 | 1 | — | 0100-giac-1.js |
| casKind | 4301 | 4 | — | 0100-giac-1.js |
| lateReply | 4305 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4307 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4318 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4319 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4329 | 7 | — | 0100-giac-1.js |
| casHint | 4337 | 13 | — | 0100-giac-1.js |
| casLoad | 4353 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4357 | 9 | — | 0100-giac-1.js |
| casFailText | 4368 | 1 | — | 0100-giac-1.js |
| casPlain | 4375 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4376 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4381 | 6 | — | 0100-giac-1.js |
| casSame | 4389 | 5 | — | 0100-giac-1.js |
| casNum | 4410 | 7 | — | 0100-giac-1.js |
| casClose | 4419 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4423 | 1 | — | 0100-giac-1.js |
| listOf | 4424 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4532 | 4 | — | 0100-giac-1.js |
| casDefinite | 4541 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4593 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4623 | 21 | — | 0100-giac-1.js |
| topSplit | 4645 | 9 | — | 0100-giac-1.js |
| casAngled | 4659 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4665 | 12 | — | 0100-giac-1.js |
| casSigned | 4680 | 9 | — | 0100-giac-1.js |
| casTry | 4689 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4827 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4848 | 64 | — | 0100-giac-1.js |
| whyNone | 4913 | 6 | — | 0100-giac-1.js |
| topArgs | 4920 | 10 | — | 0100-giac-1.js |
| orderNote | 4932 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4935 | 1 | — | 0100-giac-1.js |
| engineForm | 4936 | 1 | — | 0100-giac-1.js |
| exactAgain | 4947 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4958 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4996 | 15 | — | 0100-giac-1.js |
| quantityName | 5011 | 1 | — | 0100-giac-1.js |
| dimText | 5013 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5025 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5030 | 25 | — | 0100-giac-1.js |
| showPreview | 5063 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5075 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5076 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5077 | 36 | — | 0100-giac-1.js |
| inchHint | 5116 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5127 | 1 | — | 0100-giac-1.js |
| symbolNote | 5130 | 20 | — | 0100-giac-1.js |
| inchNote | 5150 | 11 | — | 0100-giac-1.js |
| cutMessage | 5162 | 6 | — | 0100-giac-1.js |
| commit | 5180 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5192 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5462 | 1 | — | 0100-giac-1.js |
| keptStale | 5463 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5465 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5469 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5476 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5522 | 19 | — | 0100-giac-1.js |
| releaseKept | 5543 | 31 | kept | 0100-giac-1.js |
| keptCut | 5580 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5631 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5655 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5665 | 16 | — | 0100-giac-1.js |
| definitionMade | 5681 | 24 | — | 0100-giac-1.js |
| setInput | 5705 | 11 | — | 0100-giac-1.js |
| hasAns | 5722 | 1 | — | 0110-giac-2.js |
| ansResolved | 5723 | 14 | — | 0110-giac-2.js |
| ansAgain | 5742 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5766 | 7 | — | 0110-giac-2.js |
| announce | 5798 | 7 | — | 0110-giac-2.js |
| formBoxes | 5831 | 1 | — | 0110-giac-2.js |
| cfRow | 5833 | 1 | — | 0110-giac-2.js |
| cfCol | 5834 | 1 | — | 0110-giac-2.js |
| cfOp | 5835 | 1 | — | 0110-giac-2.js |
| cfBig | 5836 | 1 | — | 0110-giac-2.js |
| cfT | 5837 | 1 | — | 0110-giac-2.js |
| cfLbl | 5838 | 1 | — | 0110-giac-2.js |
| textWidth | 5938 | 1 | — | 0110-giac-2.js |
| cfTeX | 5940 | 1 | — | 0110-giac-2.js |
| renderTeX | 5941 | 4 | — | 0110-giac-2.js |
| scanBox | 5949 | 11 | — | 0110-giac-2.js |
| boxText | 5961 | 5 | — | 0110-giac-2.js |
| isName | 5966 | 1 | — | 0110-giac-2.js |
| asUnknown | 5969 | 5 | — | 0110-giac-2.js |
| formUnknown | 5977 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5979 | 9 | — | 0110-giac-2.js |
| formVar | 5989 | 5 | — | 0110-giac-2.js |
| formValue | 5994 | 10 | — | 0110-giac-2.js |
| eqNames | 6005 | 4 | — | 0110-giac-2.js |
| countEq | 6009 | 1 | — | 0110-giac-2.js |
| formProblems | 6011 | 36 | — | 0110-giac-2.js |
| formMissing | 6048 | 9 | — | 0110-giac-2.js |
| openForm | 6058 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6181 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6243 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6267 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6317 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6321 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6356 | 7 | — | 0110-giac-2.js |
| showCellPos | 6363 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6368 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6396 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6406 | 1 | — | 0110-giac-2.js |
| buildEquations | 6407 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6441 | 2 | — | 0110-giac-2.js |
| removeEquation | 6443 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6454 | 6 | — | 0110-giac-2.js |
| eqSide | 6461 | 5 | — | 0110-giac-2.js |
| solveExpr | 6466 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6480 | 4 | — | 0110-giac-2.js |
| closeForm | 6484 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6496 | 4 | — | 0110-giac-2.js |
| focusBox | 6503 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6512 | 11 | — | 0110-giac-2.js |
| formEnter | 6526 | 17 | — | 0110-giac-2.js |
| formChanged | 6543 | 68 | — | 0110-giac-2.js |
| revealResult | 6615 | 14 | — | 0110-giac-2.js |
| formInsert | 6630 | 17 | — | 0110-giac-2.js |
| formCalculate | 6647 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6680 | 8 | — | 0110-giac-2.js |
| formRestore | 6688 | 8 | — | 0110-giac-2.js |
| formRemember | 6697 | 19 | — | 0110-giac-2.js |
| keepDraft | 6719 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6724 | 5 | — | 0110-giac-2.js |
| formStep | 6730 | 14 | — | 0110-giac-2.js |
| formClear | 6744 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6755 | 23 | — | 0110-giac-2.js |
| matrixCells | 6779 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6789 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6802 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6819 | 11 | — | 0110-giac-2.js |
| pasteValue | 6832 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6840 | 10 | — | 0110-giac-2.js |
| pastedValues | 6851 | 12 | — | 0110-giac-2.js |
| pasteText | 6865 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6871 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6938 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6947 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6976 | 27 | — | 0110-giac-2.js |
| parseBlock | 7003 | 17 | — | 0110-giac-2.js |
| formPaste | 7020 | 42 | — | 0110-giac-2.js |
| splitTop | 7064 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7075 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7118 | 9 | — | 0110-giac-2.js |
| hasX | 7133 | 1 | — | 0110-giac-2.js |
| r6 | 7134 | 1 | — | 0110-giac-2.js |
| eqVars | 7135 | 4 | — | 0110-giac-2.js |
| formGraphable | 7139 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7159 | 12 | — | 0110-giac-2.js |
| around | 7171 | 1 | — | 0110-giac-2.js |
| pairText | 7172 | 1 | — | 0110-giac-2.js |
| formGraph | 7173 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7257 | 11 | — | 0120-giac-3.js |
| plotSystem | 7269 | 15 | — | 0120-giac-3.js |
| matrixRows | 7295 | 15 | — | 0120-giac-3.js |
| graphRoute | 7310 | 32 | — | 0120-giac-3.js |
| graphOf | 7342 | 23 | — | 0120-giac-3.js |
| graphLabel | 7366 | 2 | — | 0120-giac-3.js |
| plottable | 7373 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7382 | 1 | — | 0120-giac-3.js |
| beforeClose | 7384 | 4 | — | 0120-giac-3.js |
| selectBox | 7390 | 17 | — | 0120-giac-3.js |
| firstPart | 7409 | 1 | — | 0120-giac-3.js |
| referenceParts | 7423 | 1 | — | 0120-giac-3.js |
| referenceText | 7424 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7425 | 1 | — | 0120-giac-3.js |
| lineRefs | 7427 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7428 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7455 | 20 | — | 0120-giac-3.js |
| putAns | 7478 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7489 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7491 | 1 | — | 0120-giac-3.js |
| rowValue | 7522 | 8 | — | 0120-giac-3.js |
| insertText | 7533 | 1 | — | 0120-giac-3.js |
| wrapValue | 7534 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7537 | 7 | — | 0120-giac-3.js |
| roundHowText | 7545 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7551 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7557 | 1 | — | 0120-giac-3.js |
| sureZeros | 7562 | 5 | — | 0120-giac-3.js |
| farFrom | 7568 | 8 | — | 0120-giac-3.js |
| halfUlp | 7577 | 1 | — | 0120-giac-3.js |
| keptValue | 7585 | 7 | — | 0120-giac-3.js |
| applyUnc | 7594 | 1 | — | 0120-giac-3.js |
| settlePM | 7599 | 1 | — | 0120-giac-3.js |
| settleUnc | 7604 | 22 | — | 0120-giac-3.js |
| pmRight | 7643 | 1 | — | 0120-giac-3.js |
| lossKind | 7644 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7659 | 1 | — | 0120-giac-3.js |
| lossFound | 7662 | 18 | — | 0120-giac-3.js |
| settleLoss | 7682 | 34 | — | 0120-giac-3.js |
| lossPreview | 7718 | 6 | — | 0120-giac-3.js |
| decParts | 7726 | 1 | — | 0120-giac-3.js |
| sigDigits | 7728 | 1 | — | 0120-giac-3.js |
| roundSig | 7730 | 1 | — | 0120-giac-3.js |
| decAgree | 7732 | 1 | — | 0120-giac-3.js |
| curPrecision | 7734 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7738 | 1 | — | 0120-giac-3.js |
| ansBack | 7754 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7772 | 1 | — | 0120-giac-3.js |
| bigGet | 7778 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7781 | 1 | — | 0120-giac-3.js |
| bigTried | 7782 | 1 | — | 0120-giac-3.js |
| hpGet | 7783 | 1 | — | 0120-giac-3.js |
| selUnc | 7787 | 5 | — | 0120-giac-3.js |
| lineUsable | 7793 | 1 | — | 0120-giac-3.js |
| refApprox | 7795 | 6 | — | 0120-giac-3.js |
| refineRefs | 7805 | 36 | — | 0120-giac-3.js |
| askExact | 7847 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7855 | 10 | — | 0120-giac-3.js |
| knowSure | 7867 | 26 | — | 0120-giac-3.js |
| sureRefs | 7894 | 1 | — | 0120-giac-3.js |
| lineAgain | 7900 | 1 | — | 0120-giac-3.js |
| ungrouped | 7901 | 1 | — | 0120-giac-3.js |
| bigExact | 7902 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7943 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7955 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7961 | 4 | — | 0120-giac-3.js |
| insertResult | 7966 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8004 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8013 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8015 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8021 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8022 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8030 | 1 | — | 0120-giac-3.js |
| renderHistory | 8038 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8077 | 4 | — | 0120-giac-3.js |
| drawOlder | 8081 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8096 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8100 | 12 | — | 0120-giac-3.js |
| historyItem | 8113 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8176 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8202 | 16 | — | 0120-giac-3.js |
| oneItems | 8224 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8225 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8226 | 11 | — | 0120-giac-3.js |
| oneLines | 8237 | 14 | — | 0120-giac-3.js |
| edgeFade | 8253 | 6 | — | 0120-giac-3.js |
| fadeSel | 8263 | 1 | — | 0120-giac-3.js |
| fadesIn | 8264 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8277 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8286 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8312 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8363 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8364 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8372 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8406 | 93 | — | 0120-giac-3.js |
| functionOfX | 8502 | 8 | — | 0120-giac-3.js |
| outerParens | 8511 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8530 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8589 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8599 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8609 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8622 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8626 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8638 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8640 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8653 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8656 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8676 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8682 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8683 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8690 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8720 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8721 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8725 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8743 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8861 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8908 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9094 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9156 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9188 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9209 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10323 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10337 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10347 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10369 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10381 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10391 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10453 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10493 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10622 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10664 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10671 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10672 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10684 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10685 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10686 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10687 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10693 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10719 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10727 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10793 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10835 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10844 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10853 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10862 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10872 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10886 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10902 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10907 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10919 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10920 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10922 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10925 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10931 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10946 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10953 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10971 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10982 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10987 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11001 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11016 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11030 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11031 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11033 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11076 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11094 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11102 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11123 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11124 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11136 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11149 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11183 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11197 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11350 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11359 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11377 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11386 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11407 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11413 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11434 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11440 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11450 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11465 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11497 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11502 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11541 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11570 | 17 | — | 0150-a-line-of-the.js |
| panel | 11589 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11634 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11707 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11715 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11736 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11741 | 14 | — | 0160-examples.js |
| runStarter | 11755 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11765 | 1 | — | 0160-examples.js |
| useExample | 11907 | 5 | — | 0160-examples.js |
| openExamples | 11912 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11946 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11981 | 7 | — | 0170-catalogs.js |
| catName | 12025 | 1 | — | 0170-catalogs.js |
| openCatalog | 12144 | 73 | — | 0170-catalogs.js |
| catalogRow | 12217 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12251 | 11 | — | 0170-catalogs.js |
| useItem | 12262 | 5 | — | 0170-catalogs.js |
| unitText | 12304 | 5 | — | 0170-catalogs.js |
| loadSugData | 12309 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12316 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12344 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12360 | 15 | — | 0170-catalogs.js |
| unitsIn | 12377 | 14 | — | 0170-catalogs.js |
| unitNote | 12391 | 1 | — | 0170-catalogs.js |
| conversionChips | 12426 | 13 | — | 0170-catalogs.js |
| nameChips | 12441 | 40 | — | 0170-catalogs.js |
| unitCategory | 12482 | 4 | — | 0170-catalogs.js |
| showSuggest | 12486 | 11 | — | 0170-catalogs.js |
| applySuggest | 12498 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12519 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12561 | 62 | — | 0170-catalogs.js |
| argContext | 12628 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12646 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12682 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12710 | 1 | — | 0180-plot.js |
| topParts | 12712 | 12 | — | 0180-plot.js |
| topEquals | 12725 | 9 | — | 0180-plot.js |
| lineItems | 12737 | 28 | — | 0180-plot.js |
| equal2dKey | 12769 | 1 | — | 0180-plot.js |
| equal2dFor | 12770 | 9 | — | 0180-plot.js |
| plotItems | 12779 | 7 | — | 0180-plot.js |
| itemDefines | 12789 | 1 | — | 0180-plot.js |
| boxKind | 12804 | 1 | — | 0180-plot.js |
| tRange | 12806 | 1 | — | 0180-plot.js |
| sampleCurve | 12808 | 27 | — | 0180-plot.js |
| marchCells | 12837 | 48 | — | 0180-plot.js |
| gridAxis | 12885 | 1 | — | 0180-plot.js |
| computeImplicit | 12887 | 50 | — | 0180-plot.js |
| implicitWindow | 12938 | 8 | — | 0180-plot.js |
| shownExpr | 12949 | 1 | — | 0180-plot.js |
| setItems | 12950 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12990 | 1 | — | 0190-sliders.js |
| sliderLetters | 12992 | 10 | — | 0190-sliders.js |
| withSliders | 13003 | 7 | — | 0190-sliders.js |
| sliderOf | 13013 | 9 | — | 0190-sliders.js |
| sliderSet | 13022 | 5 | — | 0190-sliders.js |
| sliderValues | 13027 | 5 | — | 0190-sliders.js |
| sliderShown | 13032 | 1 | — | 0190-sliders.js |
| sliderBox | 13035 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13163 | 22 | — | 0190-sliders.js |
| sliderGif | 13187 | 39 | — | 0190-sliders.js |
| frameWithBand | 13227 | 12 | — | 0190-sliders.js |
| closedCurve | 13241 | 6 | — | 0190-sliders.js |
| selfCrossings | 13253 | 35 | — | 0190-sliders.js |
| crossesItself | 13288 | 38 | — | 0190-sliders.js |
| overlapShare | 13329 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13365 | 1 | — | 0190-sliders.js |
| curveValue | 13366 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13382 | 23 | — | 0190-sliders.js |
| computeCurves | 13405 | 12 | — | 0190-sliders.js |
| curvesBox | 13418 | 8 | — | 0190-sliders.js |
| drawCurves | 13426 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13446 | 10 | — | 0190-sliders.js |
| openPlot | 13456 | 207 | — | 0190-sliders.js |
| openPlotWith | 13671 | 30 | — | 0190-sliders.js |
| askEngine | 13706 | 4 | — | 0190-sliders.js |
| askNumber | 13715 | 4 | — | 0190-sliders.js |
| askText | 13721 | 1 | — | 0190-sliders.js |
| withoutC | 13725 | 8 | — | 0190-sliders.js |
| applyPending | 13734 | 45 | — | 0190-sliders.js |
| compute | 13779 | 98 | — | 0190-sliders.js |
| autoView | 13877 | 50 | — | 0190-sliders.js |
| ctlRoom | 13928 | 4 | — | 0190-sliders.js |
| withoutRoom | 13933 | 5 | — | 0190-sliders.js |
| gifRoom | 13939 | 5 | — | 0190-sliders.js |
| niceStep | 13944 | 6 | — | 0190-sliders.js |
| engineNum | 13951 | 3 | — | 0190-sliders.js |
| fmt | 13955 | 7 | — | 0190-sliders.js |
| gridValues | 13964 | 8 | — | 0190-sliders.js |
| viewOk | 13973 | 4 | — | 0190-sliders.js |
| draw | 13977 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14088 | 27 | — | 0190-sliders.js |
| shortValue | 14117 | 10 | — | 0190-sliders.js |
| zoom | 14127 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14158 | 134 | — | 0190-sliders.js |
| showPoint | 14292 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14318 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14366 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14367 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14372 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14388 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14392 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14393 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14408 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14437 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14447 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14468 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14531 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14542 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14553 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14563 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14589 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14605 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14626 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14640 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14659 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14679 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14692 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14721 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14726 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14749 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14769 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14792 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14798 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14805 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14824 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14855 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14867 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14880 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14882 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14887 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14893 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14894 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14896 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14904 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14915 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14943 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15011 | 62 | — | 0230-area.js |
| syncAreaBox | 15074 | 8 | — | 0230-area.js |
| setAreaOpen | 15084 | 11 | — | 0230-area.js |
| revToggled | 15097 | 11 | — | 0230-area.js |
| revFailed | 15116 | 6 | — | 0230-area.js |
| revLit | 15122 | 1 | — | 0230-area.js |
| revTo3d | 15123 | 25 | — | 0230-area.js |
| revHint | 15150 | 13 | — | 0230-area.js |
| revReady | 15165 | 7 | — | 0230-area.js |
| buildShapes | 15176 | 27 | — | 0230-area.js |
| buildShapes2d | 15203 | 1 | — | 0230-area.js |
| drawShape2d | 15206 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15218 | 23 | — | 0230-area.js |
| areaG | 15241 | 1 | — | 0230-area.js |
| areaTyped | 15245 | 1 | — | 0230-area.js |
| areaPairChanged | 15246 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15318 | 16 | — | 0230-area.js |
| findCrossings | 15338 | 35 | — | 0230-area.js |
| crossingsOver | 15376 | 12 | — | 0230-area.js |
| niceNumber | 15390 | 14 | — | 0230-area.js |
| short | 15404 | 1 | — | 0230-area.js |
| numberPart | 15406 | 4 | — | 0230-area.js |
| splitRoots | 15411 | 8 | — | 0230-area.js |
| computeArea | 15422 | 11 | — | 0230-area.js |
| areaNotDrawn | 15434 | 10 | — | 0230-area.js |
| areaKey | 15445 | 4 | — | 0230-area.js |
| showAreaMode | 15449 | 7 | — | 0230-area.js |
| setAreaMode | 15456 | 11 | — | 0230-area.js |
| revealArea | 15468 | 9 | — | 0230-area.js |
| computeAreaOnly | 15478 | 75 | — | 0230-area.js |
| seriesY | 15555 | 11 | — | 0230-area.js |
| drawArea | 15566 | 88 | — | 0230-area.js |
| fmtK | 15655 | 5 | — | 0230-area.js |
| revState | 15661 | 4 | — | 0230-area.js |
| revUndoable | 15665 | 12 | — | 0230-area.js |
| revRestore | 15677 | 7 | — | 0230-area.js |
| revOpen | 15685 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15704 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15705 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15707 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15712 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15724 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15727 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15742 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15776 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15783 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15791 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15812 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15822 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15826 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15881 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15883 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16021 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16048 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16130 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16274 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16306 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16319 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16335 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16336 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16338 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16350 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16363 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16370 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16374 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16385 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16591 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16608 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16773 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16791 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16794 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16818 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16838 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16845 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16870 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16883 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16949 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17062 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17097 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17110 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17140 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17162 | 1 | — | 0260-volume.js |
| shapeTo3d | 17164 | 7 | — | 0260-volume.js |
| buildVolume3d | 17171 | 143 | — | 0260-volume.js |
| volumeAuto | 17316 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17328 | 6 | — | 0260-volume.js |
| drawSphere | 17336 | 26 | — | 0260-volume.js |
| clearVolume | 17363 | 8 | — | 0260-volume.js |
| setVolumeShade | 17373 | 15 | — | 0260-volume.js |
| solidNow | 17396 | 7 | — | 0260-volume.js |
| showSolidValues | 17403 | 17 | — | 0260-volume.js |
| solidRefresh | 17421 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17426 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17433 | 30 | — | 0260-volume.js |
| volumeSetup | 17464 | 10 | — | 0260-volume.js |
| realRegion | 17484 | 10 | — | 0260-volume.js |
| findRealRegion | 17494 | 58 | — | 0260-volume.js |
| signChanges | 17553 | 9 | — | 0260-volume.js |
| polar | 17562 | 1 | — | 0260-volume.js |
| regionExpr | 17565 | 6 | — | 0260-volume.js |
| regionNumeric | 17573 | 10 | — | 0260-volume.js |
| regionDigits | 17584 | 1 | — | 0260-volume.js |
| regionExact | 17590 | 1 | — | 0260-volume.js |
| regionIntegral | 17593 | 9 | — | 0260-volume.js |
| aboutValue | 17603 | 1 | — | 0260-volume.js |
| computeVolume | 17606 | 32 | — | 0260-volume.js |
| encOffer | 17641 | 9 | — | 0260-volume.js |
| computeSurface | 17652 | 64 | — | 0260-volume.js |
| encD | 17739 | 1 | — | 0260-volume.js |
| encGrid | 17741 | 5 | — | 0260-volume.js |
| encParts | 17747 | 22 | — | 0260-volume.js |
| encEdge | 17771 | 14 | — | 0260-volume.js |
| nearSimples | 17786 | 12 | — | 0260-volume.js |
| nearSimple | 17798 | 1 | — | 0260-volume.js |
| shiftSq | 17800 | 1 | — | 0260-volume.js |
| encValues | 17802 | 1 | — | 0260-volume.js |
| encRound | 17804 | 39 | — | 0260-volume.js |
| encRect | 17845 | 33 | — | 0260-volume.js |
| encSum | 17880 | 28 | — | 0260-volume.js |
| encNumeric | 17910 | 6 | — | 0260-volume.js |
| encText | 17917 | 12 | — | 0260-volume.js |
| encExpr | 17931 | 13 | — | 0260-volume.js |
| encIntegral | 17946 | 20 | — | 0260-volume.js |
| encRegion | 17969 | 34 | — | 0260-volume.js |
| computeEnclosed | 18004 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18094 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18095 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18108 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18120 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18141 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18143 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18243 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18316 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18333 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18333 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18335 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18342 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18357 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18365 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18371 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18405 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18415 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18427 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18511 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18517 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18526 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18598 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18600 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18609 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18634 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18665 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18731 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18751 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18764 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18775 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18776 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18782 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18832 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18833 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18839 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18863 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18872 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18903 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18910 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18913 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18920 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18938 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18942 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18966 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18973 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18978 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18979 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19163 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19176 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19226 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19234 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19250 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19284 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19302 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19303 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19310 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19316 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19328 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19333 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19348 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19367 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19388 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19438 | 10 | — | 0290-3d-plot-1.js |
| labText | 19449 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19452 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19453 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19464 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19479 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19484 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19503 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19518 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19547 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19549 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19551 | 1 | — | 0290-3d-plot-1.js |
| digits | 19553 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19563 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19567 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19574 | 29 | — | 0290-3d-plot-1.js |
| digText | 19604 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19613 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19615 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19617 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19621 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19633 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19713 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19722 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19738 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19745 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19918 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19945 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19974 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19995 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20007 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20020 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20033 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20091 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20094 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20123 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20201 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20232 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20273 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20318 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20325 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20331 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20340 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20345 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20351 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20352 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20353 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20357 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20358 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20359 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20367 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20419 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20443 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20500 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20530 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20561 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20585 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20592 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20647 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20654 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20865 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20884 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20927 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20930 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20931 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20933 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20937 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20943 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21058 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21107 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21127 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21262 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21275 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21332 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21453 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21618 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21661 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21861 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21882 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21884 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21895 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21914 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21945 | 1 | — | 0310-3d-plot-3.js |
| pp | 21947 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21950 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21957 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21967 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21974 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22012 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22052 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22060 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22067 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22097 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22099 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22106 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22123 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22137 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22212 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22327 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22397 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22426 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22479 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22504 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22563 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22575 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22827 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22831 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23614 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23627 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23648 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23679 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23902 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23911 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23914 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23917 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23918 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23924 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23935 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23936 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23949 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23982 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23996 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24016 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24039 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24063 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24084 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24099 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24119 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24145 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24155 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24179 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24192 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24218 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24755 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24761 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24763 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24782 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24840 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24844 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24850 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24858 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24870 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25074 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25077 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25080 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25081 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25082 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25108 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25115 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25127 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25136 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25156 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25179 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25185 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25189 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25208 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25246 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25290 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25324 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25326 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25327 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25333 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25335 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25347 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25360 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25372 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25383 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25402 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25415 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25437 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25444 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25456 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25461 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25506 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25534 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25549 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25586 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25654 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25874 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25899 | 14 | — | 0380-user-definitions.js |
| noteNames | 25914 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25930 | 27 | — | 0380-user-definitions.js |
| renameDef | 25961 | 9 | — | 0380-user-definitions.js |
| defsNow | 25971 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25977 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25993 | 1 | — | 0380-user-definitions.js |
| openDefs | 25994 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26138 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26146 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26165 | 9 | — | 0390-exchange-rates.js |
| openRates | 26174 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26208 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26218 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26219 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26228 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26239 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26249 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26293 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26314 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26326 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26339 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26352 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26353 | 28 | — | 0400-history-search-selection.js |
| selKey | 26386 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26387 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26411 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26436 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26444 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26473 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26481 | 12 | — | 0400-history-search-selection.js |
| selMore | 26493 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26566 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26571 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26583 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26584 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26600 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26609 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26634 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26659 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26673 | 7 | — | 0410-memory-keys.js |
| showMemory | 26680 | 9 | — | 0410-memory-keys.js |
| memOp | 26695 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26712 | 3 | — | 0410-memory-keys.js |
| memAdd | 26715 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26766 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26783 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26793 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26799 | 5 | — | 0420-what-is-new.js |
| closeNews | 26806 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26807 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26852 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26875 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26879 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26890 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26892 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26921 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26931 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26936 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26945 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26995 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26997 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27013 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27022 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27031 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27049 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27071 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27089 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27098 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27115 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27118 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27124 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27133 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27143 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27154 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27178 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27199 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27200 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27214 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27220 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27226 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27241 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27345 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27352 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27380 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27386 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27395 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27402 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27410 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27412 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27418 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27423 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27428 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27429 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27430 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27439 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27444 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27455 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27462 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27486 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27489 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27506 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27537 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27544 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27547 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27550 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27554 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27565 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27584 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27803 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27821 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27823 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27831 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27834 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27843 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27850 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27857 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27885 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27886 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27890 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27902 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27916 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27978 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28011 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28099 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28112 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28145 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28209 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28211 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28249 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28280 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28302 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28361 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28371 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28381 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28479 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28553 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28602 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28676 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28716 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28722 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28780 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28789 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28817 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28863 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28882 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28888 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28894 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28940 | 1 | — | 0450-conversion.js |
| fuelFrom | 28941 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28944 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28963 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28965 | 5 | — | 0460-statistics-1.js |
| statNum | 28971 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28986 | 5 | — | 0460-statistics-1.js |
| statVal | 28995 | 4 | — | 0460-statistics-1.js |
| statPlain | 29007 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29018 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29030 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29042 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29055 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29062 | 4 | — | 0460-statistics-1.js |
| statMedian | 29072 | 1 | — | 0460-statistics-1.js |
| statSum | 29076 | 5 | — | 0460-statistics-1.js |
| statOne | 29082 | 17 | — | 0460-statistics-1.js |
| allSame | 29102 | 1 | — | 0460-statistics-1.js |
| statLine | 29105 | 17 | — | 0460-statistics-1.js |
| statR2 | 29124 | 10 | — | 0460-statistics-1.js |
| statModels | 29135 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29254 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29264 | 14 | — | 0460-statistics-1.js |
| slipKey | 29306 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29308 | 155 | — | 0460-statistics-1.js |
| importDecode | 29478 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29495 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29516 | 7 | — | 0460-statistics-1.js |
| importParse | 29524 | 33 | — | 0460-statistics-1.js |
| importFailText | 29557 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29568 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29583 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29658 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29682 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29688 | 2 | — | 0460-statistics-1.js |
| noteWord | 29692 | 1 | — | 0460-statistics-1.js |
| noteUses | 29694 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29708 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30379 | 9 | — | 0460-statistics-1.js |
| DISTS | 30389 | 7 | — | 0460-statistics-1.js |
| distCheck | 30398 | 7 | — | 0460-statistics-1.js |
| distPdf | 30406 | 14 | — | 0460-statistics-1.js |
| distMoments | 30441 | 7 | — | 0470-statistics-2.js |
| distRange | 30448 | 8 | — | 0470-statistics-2.js |
| distExpr | 30462 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30479 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30522 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30550 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30566 | 8 | — | 0470-statistics-2.js |
| tickNum | 30574 | 1 | — | 0470-statistics-2.js |
| binStep | 30578 | 10 | — | 0470-statistics-2.js |
| statPoly | 30589 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30610 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30612 | 1 | — | 0470-statistics-2.js |
| statsNow | 30618 | 1 | — | 0470-statistics-2.js |
| statsWith | 30625 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30637 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30660 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30674 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31412 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31799 | 1 | — | 0480-tools-1.js |
| toolMatches | 31800 | 6 | — | 0480-tools-1.js |
| toolTexts | 31811 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31824 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31833 | 4 | — | 0480-tools-1.js |
| toolMoment | 31842 | 1 | — | 0480-tools-1.js |
| toolCopy | 31843 | 1 | — | 0480-tools-1.js |
| toolKeep | 31844 | 1 | — | 0480-tools-1.js |
| toolMemo | 31846 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31847 | 1 | — | 0480-tools-1.js |
| itApi | 31848 | 8 | — | 0480-tools-1.js |
| loadCAD | 31857 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31863 | 4 | — | 0480-tools-1.js |
| cadApi | 31867 | 12 | — | 0480-tools-1.js |
| openCAD | 31879 | 4 | — | 0480-tools-1.js |
| pickCad | 31885 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31910 | 8 | — | 0480-tools-1.js |
| cadArrived | 31918 | 26 | — | 0480-tools-1.js |
| loadAR | 31945 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31948 | 4 | — | 0480-tools-1.js |
| arApi | 31954 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31961 | 3 | — | 0480-tools-1.js |
| loadTech | 31967 | 4 | — | 0480-tools-1.js |
| jsonOf | 31971 | 1 | — | 0480-tools-1.js |
| techApi | 31972 | 23 | — | 0480-tools-1.js |
| openTech | 31995 | 3 | — | 0480-tools-1.js |
| addToolLine | 32000 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32014 | 1 | — | 0480-tools-1.js |
| itKindOf | 32019 | 15 | — | 0480-tools-1.js |
| itWork | 32034 | 4 | — | 0480-tools-1.js |
| itPreview | 32039 | 8 | — | 0480-tools-1.js |
| itCommit | 32048 | 8 | — | 0480-tools-1.js |
| updateItBand | 32059 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32075 | 3 | — | 0480-tools-1.js |
| useTool | 32078 | 11 | — | 0480-tools-1.js |
| toolRow | 32089 | 5 | — | 0480-tools-1.js |
| openTools | 32094 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32160 | 2 | — | 0480-tools-1.js |
| PV | 32163 | 23 | — | 0480-tools-1.js |
| PHYS | 32188 | 144 | — | 0480-tools-1.js |
| sigDigits | 32333 | 8 | — | 0480-tools-1.js |
| sigRound | 32343 | 13 | — | 0480-tools-1.js |
| unitShow | 32357 | 1 | — | 0480-tools-1.js |
| supNum | 32358 | 1 | — | 0480-tools-1.js |
| unitDim | 32361 | 8 | — | 0480-tools-1.js |
| physValue | 32371 | 15 | — | 0480-tools-1.js |
| physParse | 32387 | 6 | — | 0480-tools-1.js |
| physSolve | 32394 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32435 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32636 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32637 | 1 | — | 0480-tools-1.js |
| prRng | 32640 | 5 | — | 0480-tools-1.js |
| prGcd | 32645 | 1 | — | 0480-tools-1.js |
| prQ | 32646 | 1 | — | 0480-tools-1.js |
| prQtext | 32647 | 1 | — | 0480-tools-1.js |
| prPoly | 32650 | 9 | — | 0480-tools-1.js |
| prMake | 32660 | 75 | — | 0480-tools-1.js |
| prSteps | 32736 | 1 | — | 0480-tools-1.js |
| prAsk | 32737 | 6 | — | 0480-tools-1.js |
| prAnswer | 32744 | 8 | — | 0480-tools-1.js |
| prParts | 32753 | 7 | — | 0480-tools-1.js |
| prJudge | 32761 | 23 | — | 0480-tools-1.js |
| prHint | 32785 | 11 | — | 0480-tools-1.js |
| prRedo | 32796 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32797 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32798 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32802 | 2 | — | 0480-tools-1.js |
| prIsIT | 32804 | 1 | — | 0480-tools-1.js |
| prSub | 32805 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32806 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32807 | 76 | — | 0480-tools-1.js |
| prAskIT | 32883 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32909 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32921 | 18 | — | 0480-tools-1.js |
| prHintIT | 32940 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32968 | 32 | — | 0480-tools-1.js |
| itGoName | 33116 | 6 | — | 0490-tools-2.js |
| itGo | 33122 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33127 | 23 | — | 0490-tools-2.js |
| openITIndex | 33150 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33164 | 13 | — | 0490-tools-2.js |
| prPrint | 33177 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33187 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33297 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33381 | 1 | — | 0490-tools-2.js |
| cardOf | 33390 | 1 | — | 0490-tools-2.js |
| levelName | 33391 | 1 | — | 0490-tools-2.js |
| openLearn | 33392 | 30 | — | 0490-tools-2.js |
| cardGraph | 33423 | 34 | — | 0490-tools-2.js |
| cardExample | 33461 | 18 | — | 0490-tools-2.js |
| cardSection | 33479 | 1 | — | 0490-tools-2.js |
| symLearned | 33496 | 1 | — | 0490-tools-2.js |
| symDictInto | 33497 | 26 | — | 0490-tools-2.js |
| symExample | 33527 | 7 | — | 0490-tools-2.js |
| symSlider | 33535 | 25 | — | 0490-tools-2.js |
| openSymCard | 33561 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33588 | 33 | — | 0490-tools-2.js |
| openCard | 33622 | 34 | — | 0490-tools-2.js |
| autoArgs | 33657 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33667 | 27 | — | 0490-tools-2.js |
| keyWhere | 33698 | 8 | — | 0490-tools-2.js |
| howShown | 33706 | 1 | — | 0490-tools-2.js |
| howGo | 33707 | 1 | — | 0490-tools-2.js |
| howRow | 33708 | 9 | — | 0490-tools-2.js |
| cardForLine | 33718 | 24 | — | 0490-tools-2.js |
| cardKeys | 33743 | 1 | — | 0490-tools-2.js |
| cardHow | 33748 | 7 | — | 0490-tools-2.js |
| lsE | 33756 | 1 | — | 0490-tools-2.js |
| lsS | 33757 | 1 | — | 0490-tools-2.js |
| ownText | 33759 | 1 | — | 0490-tools-2.js |
| lessonFill | 33770 | 10 | — | 0490-tools-2.js |
| prHow | 33782 | 1 | — | 0490-tools-2.js |
| unitSheet | 33785 | 10 | — | 0490-tools-2.js |
| newestLine | 33798 | 1 | — | 0490-tools-2.js |
| openToolId | 33799 | 1 | — | 0490-tools-2.js |
| open3dTry | 33800 | 7 | — | 0490-tools-2.js |
| needLine | 33807 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33808 | 36 | — | 0490-tools-2.js |
| openAppCard | 33844 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33863 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33868 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33876 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33888 | 8 | — | 0500-lists.js |
| openLists | 33896 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33906 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33973 | 2 | — | 0510-result-actions.js |
| copyActs | 33975 | 1 | — | 0510-result-actions.js |
| valueSheet | 33976 | 6 | — | 0510-result-actions.js |
| resultSheet | 33990 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34003 | 7 | — | 0510-result-actions.js |
| keepResult | 34017 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34190 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34395 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34432 | 11 | — | 0520-settings.js |
| fitBar | 34449 | 8 | — | 0520-settings.js |
| fitEntry | 34467 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34483 | 10 | — | 0520-settings.js |
| precisionSheet | 34494 | 14 | — | 0520-settings.js |
| cycle | 34508 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34534 | 5 | — | 0530-about.js |
| shareApp | 34540 | 6 | — | 0530-about.js |
| sendFeedback | 34548 | 9 | — | 0530-about.js |
| openAbout | 34557 | 51 | — | 0530-about.js |
| loadLicenses | 34609 | 10 | — | 0530-about.js |
| openLicenses | 34619 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34649 | 1 | — | 0540-pro.js |
| proPrompt | 34655 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34692 | 5 | — | 0540-pro.js |
| openTerms | 34700 | 1 | — | 0540-pro.js |
| cautionLine | 34706 | 4 | — | 0540-pro.js |
| joinSentences | 34711 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34716 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34728 | 1 | — | 0540-pro.js |
| PRO_LINE | 34730 | 24 | — | 0540-pro.js |
| PRO_INFO | 34755 | 32 | — | 0540-pro.js |
| proFeatures | 34791 | 7 | — | 0540-pro.js |
| proIco | 34821 | 6 | — | 0540-pro.js |
| freeFeatures | 34828 | 6 | — | 0540-pro.js |
| openPro | 34834 | 7 | — | 0540-pro.js |
| proStrip | 34845 | 18 | — | 0540-pro.js |
| fillPro | 34863 | 78 | — | 0540-pro.js |
| buyPro | 34941 | 4 | — | 0540-pro.js |
| restorePro | 34945 | 5 | — | 0540-pro.js |
| proChanged | 34951 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34967 | 30 | — | 0550-export.js |
| plainNumber | 35002 | 4 | — | 0550-export.js |
| clearHistImport | 35014 | 4 | histImport | 0550-export.js |
| importHistory | 35018 | 6 | histImport | 0550-export.js |
| csvContext | 35039 | 6 | — | 0550-export.js |
| readContext | 35045 | 13 | — | 0550-export.js |
| mapSnapshot | 35058 | 1 | — | 0550-export.js |
| fitFormOk | 35063 | 1 | — | 0550-export.js |
| histArith | 35064 | 1 | — | 0550-export.js |
| histValueOk | 35065 | 1 | — | 0550-export.js |
| saysExact | 35068 | 1 | — | 0550-export.js |
| keptValueOk | 35069 | 1 | — | 0550-export.js |
| histDec | 35077 | 1 | — | 0550-export.js |
| histKindCell | 35085 | 1 | — | 0550-export.js |
| histValueCell | 35092 | 1 | — | 0550-export.js |
| histSolFits | 35095 | 9 | — | 0550-export.js |
| histValueFits | 35107 | 21 | — | 0550-export.js |
| histToolFromFile | 35132 | 15 | — | 0550-export.js |
| withZeros | 35149 | 1 | — | 0550-export.js |
| histKeyExpr | 35150 | 1 | — | 0550-export.js |
| histFromComma | 35152 | 7 | — | 0550-export.js |
| histFromFile | 35163 | 6 | — | 0550-export.js |
| histExprFromFile | 35172 | 4 | — | 0550-export.js |
| histMinute | 35178 | 1 | — | 0550-export.js |
| histFileSame | 35191 | 23 | — | 0550-export.js |
| histAnswerKey | 35217 | 6 | — | 0550-export.js |
| histSameLine | 35226 | 2 | — | 0550-export.js |
| renumberRead | 35232 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35247 | 6 | — | 0550-export.js |
| parseHistoryFile | 35254 | 91 | — | 0550-export.js |
| histCsvKey | 35370 | 1 | — | 0550-export.js |
| readHistoryFile | 35379 | 85 | histPinned | 0550-export.js |
| historyFileText | 35468 | 1 | — | 0550-export.js |
| exportHistory | 35471 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35502 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35507 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35515 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35525 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35531 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35540 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35558 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35588 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35611 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35618 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35653 | 7 | — | 0570-back-pause.js |
| resetKeys | 35664 | 5 | — | 0570-back-pause.js |
| resetSheet | 35669 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35694 | 12 | — | 0570-back-pause.js |
| undoReady | 35708 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35712 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35714 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35717 | 7 | — | 0570-back-pause.js |
| resetAll | 35724 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35754 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35763 | 23 | — | 0570-back-pause.js |
| defsOf | 35786 | 1 | — | 0570-back-pause.js |
| namesGone | 35788 | 10 | — | 0570-back-pause.js |
| putBackLater | 35801 | 7 | — | 0570-back-pause.js |
| lostSheet | 35810 | 10 | — | 0570-back-pause.js |
| resetUndo | 35820 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35881 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35890 | 4 | — | 0570-back-pause.js |
| plainObj | 35894 | 1 | — | 0570-back-pause.js |
| keptInner | 35896 | 1 | — | 0570-back-pause.js |
| nameOk | 35898 | 1 | — | 0570-back-pause.js |
| textOk | 35899 | 1 | — | 0570-back-pause.js |
| defVarOk | 35900 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35901 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35904 | 2 | — | 0570-back-pause.js |
| backupValue | 35907 | 57 | — | 0570-back-pause.js |
| backupCheck | 35967 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36016 | 4 | — | 0570-back-pause.js |
| utf8Size | 36041 | 10 | — | 0570-back-pause.js |
| megabytes | 36051 | 1 | — | 0570-back-pause.js |
| groupedInt | 36052 | 1 | — | 0570-back-pause.js |
| backupOver | 36054 | 35 | — | 0570-back-pause.js |
| backupData | 36090 | 24 | — | 0570-back-pause.js |
| backupExport | 36114 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36151 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36165 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36183 | 13 | — | 0570-back-pause.js |
| backupArrived | 36197 | 7 | — | 0570-back-pause.js |
| backupSheet | 36205 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36235 | 1 | — | 0570-back-pause.js |
| defineEach | 36237 | 12 | — | 0570-back-pause.js |
| backupApply | 36249 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36300 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36301 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36334 | 3 | — | 0580-boot.js |
| activeSkin | 36337 | 1 | — | 0580-boot.js |
| skinFace | 36339 | 6 | — | 0580-boot.js |
| openSettingAt | 36346 | 8 | — | 0580-boot.js |
| openThemes | 36355 | 5 | — | 0580-boot.js |
| closeSkinTip | 36365 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36366 | 21 | skinTip | 0580-boot.js |
| tellBars | 36390 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36400 | 7 | — | 0580-boot.js |
| addKeyHint | 36408 | 4 | — | 0580-boot.js |
| syncKeyHints | 36412 | 6 | — | 0580-boot.js |
| fitKeyHints | 36420 | 13 | — | 0580-boot.js |
| applyTheme | 36434 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36465 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36489 | 20 | — | 0580-boot.js |
| chooseLanguage | 36512 | 5 | — | 0580-boot.js |
| langAutoLabel | 36518 | 5 | — | 0580-boot.js |
| langAutoNote | 36523 | 1 | — | 0580-boot.js |
| setLanguage | 36524 | 25 | — | 0580-boot.js |
| boot | 36573 | 28 | — | 0580-boot.js |
| startupMark | 36606 | 8 | — | 0580-boot.js |
| startEngine | 36614 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
