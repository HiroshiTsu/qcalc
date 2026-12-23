# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,759、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22894 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30736 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29770 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24281 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5209 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22638 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25717 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27646 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13519 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34252 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16448 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24933 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21724 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32497 | 193 | tools | 0480-tools-1.js |
| openWhole | 8926 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19042 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31474 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20717 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19808 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16671 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21516 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29370 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11264 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32250 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17234 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26057 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16193 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4690 | 138 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15946 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14221 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11425 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1715 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2707 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27880 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1582 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10656 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1722 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2212 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2448 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26227 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8055 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2672 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26355 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29643 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1719 | 46 | 2 | keepLine, releaseKept |
| histSel | 1697 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1724 | 7 | 2 | liveCell, liveCellOff |
| page | 2006 | 7 | 2 | setPage, settingsChanged |
| sugData | 12341 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1699 | 5 | 2 | memAdd, memOp |
| backupTip | 36387 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1697 | 4 | 2 | closeNews, showNews |
| fromBand | 1725 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5178 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5178 | 3 | 2 | commit, commitWork |
| skinTip | 36452 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1697 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1724 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1795 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1723 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5178 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11798 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12341 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35073 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3269 | 11 | 1 | startEngine |
| ansNos | 1599 | 9 | 1 | setAnsNos |
| PRO | 1148 | 6 | 1 | proChanged |
| keysFolded | 2256 | 6 | 1 | foldKeys |
| dualKeys | 2212 | 5 | 1 | applyDualKeys |
| histTouching | 1738 | 4 | 1 | histTouchEnd |
| rpnKeys | 2165 | 4 | 1 | buildKeypad |
| digitsSeen | 27084 | 4 | 1 | digitsMark |
| histReveal | 1728 | 3 | 1 | revealHistLine |
| pinch | 1855 | 3 | 1 | bindPinch |
| engineName | 34586 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1723 | 2 | 1 | showPreview |
| progEl | 2384 | 2 | 1 | progBand |
| previewTimer | 3269 | 2 | 1 | exprChanged |
| busyTimer | 5178 | 2 | 1 | commitWork |
| flashTimer | 5491 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 988 | 8 | — | 0050-number-format.js |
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
| casTry | 4690 | 138 | casUsed | 0100-giac-1.js |
| withGiac | 4834 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4857 | 64 | — | 0100-giac-1.js |
| whyNone | 4922 | 6 | — | 0100-giac-1.js |
| topArgs | 4929 | 10 | — | 0100-giac-1.js |
| orderNote | 4941 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4944 | 1 | — | 0100-giac-1.js |
| engineForm | 4945 | 1 | — | 0100-giac-1.js |
| exactAgain | 4956 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4967 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5005 | 15 | — | 0100-giac-1.js |
| quantityName | 5020 | 1 | — | 0100-giac-1.js |
| dimText | 5022 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5034 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5039 | 25 | — | 0100-giac-1.js |
| showPreview | 5072 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5084 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5085 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5086 | 36 | — | 0100-giac-1.js |
| inchHint | 5125 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5136 | 1 | — | 0100-giac-1.js |
| symbolNote | 5139 | 20 | — | 0100-giac-1.js |
| inchNote | 5159 | 11 | — | 0100-giac-1.js |
| cutMessage | 5171 | 6 | — | 0100-giac-1.js |
| commit | 5190 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5206 | 3 | — | 0100-giac-1.js |
| commitWork | 5209 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5485 | 1 | — | 0100-giac-1.js |
| keptStale | 5486 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5488 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5492 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5499 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5543 | 19 | — | 0100-giac-1.js |
| releaseKept | 5564 | 31 | kept | 0100-giac-1.js |
| keptCut | 5601 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5649 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5673 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5683 | 16 | — | 0100-giac-1.js |
| definitionMade | 5699 | 24 | — | 0100-giac-1.js |
| setInput | 5723 | 11 | — | 0100-giac-1.js |
| hasAns | 5740 | 1 | — | 0110-giac-2.js |
| ansResolved | 5741 | 14 | — | 0110-giac-2.js |
| ansAgain | 5760 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5784 | 7 | — | 0110-giac-2.js |
| announce | 5816 | 7 | — | 0110-giac-2.js |
| formBoxes | 5849 | 1 | — | 0110-giac-2.js |
| cfRow | 5851 | 1 | — | 0110-giac-2.js |
| cfCol | 5852 | 1 | — | 0110-giac-2.js |
| cfOp | 5853 | 1 | — | 0110-giac-2.js |
| cfBig | 5854 | 1 | — | 0110-giac-2.js |
| cfT | 5855 | 1 | — | 0110-giac-2.js |
| cfLbl | 5856 | 1 | — | 0110-giac-2.js |
| textWidth | 5956 | 1 | — | 0110-giac-2.js |
| cfTeX | 5958 | 1 | — | 0110-giac-2.js |
| renderTeX | 5959 | 4 | — | 0110-giac-2.js |
| scanBox | 5967 | 11 | — | 0110-giac-2.js |
| boxText | 5979 | 5 | — | 0110-giac-2.js |
| isName | 5984 | 1 | — | 0110-giac-2.js |
| asUnknown | 5987 | 5 | — | 0110-giac-2.js |
| formUnknown | 5995 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5997 | 9 | — | 0110-giac-2.js |
| formVar | 6007 | 5 | — | 0110-giac-2.js |
| formValue | 6012 | 10 | — | 0110-giac-2.js |
| eqNames | 6023 | 4 | — | 0110-giac-2.js |
| countEq | 6027 | 1 | — | 0110-giac-2.js |
| formProblems | 6029 | 36 | — | 0110-giac-2.js |
| formMissing | 6066 | 9 | — | 0110-giac-2.js |
| openForm | 6076 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6199 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6261 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6285 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6335 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6339 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6374 | 7 | — | 0110-giac-2.js |
| showCellPos | 6381 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6386 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6414 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6424 | 1 | — | 0110-giac-2.js |
| buildEquations | 6425 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6459 | 2 | — | 0110-giac-2.js |
| removeEquation | 6461 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6472 | 6 | — | 0110-giac-2.js |
| eqSide | 6479 | 5 | — | 0110-giac-2.js |
| solveExpr | 6484 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6498 | 4 | — | 0110-giac-2.js |
| closeForm | 6502 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6514 | 4 | — | 0110-giac-2.js |
| focusBox | 6521 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6530 | 11 | — | 0110-giac-2.js |
| formEnter | 6544 | 17 | — | 0110-giac-2.js |
| formChanged | 6561 | 68 | — | 0110-giac-2.js |
| revealResult | 6633 | 14 | — | 0110-giac-2.js |
| formInsert | 6648 | 17 | — | 0110-giac-2.js |
| formCalculate | 6665 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6698 | 8 | — | 0110-giac-2.js |
| formRestore | 6706 | 8 | — | 0110-giac-2.js |
| formRemember | 6715 | 19 | — | 0110-giac-2.js |
| keepDraft | 6737 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6742 | 5 | — | 0110-giac-2.js |
| formStep | 6748 | 14 | — | 0110-giac-2.js |
| formClear | 6762 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6773 | 23 | — | 0110-giac-2.js |
| matrixCells | 6797 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6807 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6820 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6837 | 11 | — | 0110-giac-2.js |
| pasteValue | 6850 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6858 | 10 | — | 0110-giac-2.js |
| pastedValues | 6869 | 12 | — | 0110-giac-2.js |
| pasteText | 6883 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6889 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6956 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6965 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6994 | 27 | — | 0110-giac-2.js |
| parseBlock | 7021 | 17 | — | 0110-giac-2.js |
| formPaste | 7038 | 42 | — | 0110-giac-2.js |
| splitTop | 7082 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7093 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7136 | 9 | — | 0110-giac-2.js |
| hasX | 7151 | 1 | — | 0110-giac-2.js |
| r6 | 7152 | 1 | — | 0110-giac-2.js |
| eqVars | 7153 | 4 | — | 0110-giac-2.js |
| formGraphable | 7157 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7177 | 12 | — | 0110-giac-2.js |
| around | 7189 | 1 | — | 0110-giac-2.js |
| pairText | 7190 | 1 | — | 0110-giac-2.js |
| formGraph | 7191 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7275 | 11 | — | 0120-giac-3.js |
| plotSystem | 7287 | 15 | — | 0120-giac-3.js |
| matrixRows | 7313 | 15 | — | 0120-giac-3.js |
| graphRoute | 7328 | 32 | — | 0120-giac-3.js |
| graphOf | 7360 | 23 | — | 0120-giac-3.js |
| graphLabel | 7384 | 2 | — | 0120-giac-3.js |
| plottable | 7391 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7400 | 1 | — | 0120-giac-3.js |
| beforeClose | 7402 | 4 | — | 0120-giac-3.js |
| selectBox | 7408 | 17 | — | 0120-giac-3.js |
| firstPart | 7427 | 1 | — | 0120-giac-3.js |
| referenceParts | 7441 | 1 | — | 0120-giac-3.js |
| referenceText | 7442 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7443 | 1 | — | 0120-giac-3.js |
| lineRefs | 7445 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7446 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7473 | 20 | — | 0120-giac-3.js |
| putAns | 7496 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7507 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7509 | 1 | — | 0120-giac-3.js |
| rowValue | 7540 | 8 | — | 0120-giac-3.js |
| insertText | 7551 | 1 | — | 0120-giac-3.js |
| wrapValue | 7552 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7555 | 7 | — | 0120-giac-3.js |
| roundHowText | 7563 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7569 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7575 | 1 | — | 0120-giac-3.js |
| sureZeros | 7580 | 5 | — | 0120-giac-3.js |
| farFrom | 7586 | 8 | — | 0120-giac-3.js |
| halfUlp | 7595 | 1 | — | 0120-giac-3.js |
| keptValue | 7603 | 7 | — | 0120-giac-3.js |
| applyUnc | 7612 | 1 | — | 0120-giac-3.js |
| settlePM | 7617 | 1 | — | 0120-giac-3.js |
| settleUnc | 7622 | 22 | — | 0120-giac-3.js |
| pmRight | 7661 | 1 | — | 0120-giac-3.js |
| lossKind | 7662 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7677 | 1 | — | 0120-giac-3.js |
| lossFound | 7680 | 18 | — | 0120-giac-3.js |
| settleLoss | 7700 | 34 | — | 0120-giac-3.js |
| lossPreview | 7736 | 6 | — | 0120-giac-3.js |
| decParts | 7744 | 1 | — | 0120-giac-3.js |
| sigDigits | 7746 | 1 | — | 0120-giac-3.js |
| roundSig | 7748 | 1 | — | 0120-giac-3.js |
| decAgree | 7750 | 1 | — | 0120-giac-3.js |
| curPrecision | 7752 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7756 | 1 | — | 0120-giac-3.js |
| ansBack | 7772 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7790 | 1 | — | 0120-giac-3.js |
| bigGet | 7796 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7799 | 1 | — | 0120-giac-3.js |
| bigTried | 7800 | 1 | — | 0120-giac-3.js |
| hpGet | 7801 | 1 | — | 0120-giac-3.js |
| selUnc | 7805 | 5 | — | 0120-giac-3.js |
| lineUsable | 7811 | 1 | — | 0120-giac-3.js |
| refApprox | 7813 | 6 | — | 0120-giac-3.js |
| refineRefs | 7823 | 36 | — | 0120-giac-3.js |
| askExact | 7865 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7873 | 10 | — | 0120-giac-3.js |
| knowSure | 7885 | 26 | — | 0120-giac-3.js |
| sureRefs | 7912 | 1 | — | 0120-giac-3.js |
| lineAgain | 7918 | 1 | — | 0120-giac-3.js |
| ungrouped | 7919 | 1 | — | 0120-giac-3.js |
| bigExact | 7920 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7961 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7973 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7979 | 4 | — | 0120-giac-3.js |
| insertResult | 7984 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8022 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8031 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8033 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8039 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8040 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8048 | 1 | — | 0120-giac-3.js |
| renderHistory | 8056 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8095 | 4 | — | 0120-giac-3.js |
| drawOlder | 8099 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8114 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8118 | 12 | — | 0120-giac-3.js |
| historyItem | 8131 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8194 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8220 | 16 | — | 0120-giac-3.js |
| oneItems | 8242 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8243 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8244 | 11 | — | 0120-giac-3.js |
| oneLines | 8255 | 14 | — | 0120-giac-3.js |
| edgeFade | 8271 | 6 | — | 0120-giac-3.js |
| fadeSel | 8281 | 1 | — | 0120-giac-3.js |
| fadesIn | 8282 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8295 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8304 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8330 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8381 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8382 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8390 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8424 | 93 | — | 0120-giac-3.js |
| functionOfX | 8520 | 8 | — | 0120-giac-3.js |
| outerParens | 8529 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8548 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8607 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8617 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8627 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8640 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8644 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8656 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8658 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8671 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8674 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8694 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8700 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8701 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8708 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8738 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8739 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8743 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8761 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8879 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8926 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9112 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9174 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9206 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9227 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10341 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10355 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10358 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10365 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10382 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10386 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10387 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10399 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10409 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10471 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10511 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10640 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10682 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10689 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10690 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10702 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10703 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10704 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10705 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10711 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10737 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10745 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10811 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10853 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10862 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10871 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10880 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10890 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10904 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10920 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10925 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10937 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10938 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10940 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10943 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10949 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10961 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10962 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10964 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10971 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10989 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11000 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11005 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11019 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11034 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11048 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11049 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11098 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11100 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11143 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11161 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11169 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11190 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11191 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11203 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11216 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11250 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11264 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11417 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11426 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11444 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11453 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11474 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11480 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11501 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11507 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11517 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11532 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11564 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11569 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11608 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11637 | 17 | — | 0150-a-line-of-the.js |
| panel | 11656 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11701 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11770 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11778 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11799 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11804 | 14 | — | 0160-examples.js |
| runStarter | 11818 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11828 | 1 | — | 0160-examples.js |
| useExample | 11970 | 5 | — | 0160-examples.js |
| openExamples | 11975 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12009 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12044 | 7 | — | 0170-catalogs.js |
| catName | 12088 | 1 | — | 0170-catalogs.js |
| openCatalog | 12207 | 73 | — | 0170-catalogs.js |
| catalogRow | 12280 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12314 | 11 | — | 0170-catalogs.js |
| useItem | 12325 | 5 | — | 0170-catalogs.js |
| unitText | 12367 | 5 | — | 0170-catalogs.js |
| loadSugData | 12372 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12379 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12407 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12423 | 15 | — | 0170-catalogs.js |
| unitsIn | 12440 | 14 | — | 0170-catalogs.js |
| unitNote | 12454 | 1 | — | 0170-catalogs.js |
| conversionChips | 12489 | 13 | — | 0170-catalogs.js |
| nameChips | 12504 | 40 | — | 0170-catalogs.js |
| unitCategory | 12545 | 4 | — | 0170-catalogs.js |
| showSuggest | 12549 | 11 | — | 0170-catalogs.js |
| applySuggest | 12561 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12582 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12624 | 62 | — | 0170-catalogs.js |
| argContext | 12691 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12709 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12745 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12773 | 1 | — | 0180-plot.js |
| topParts | 12775 | 12 | — | 0180-plot.js |
| topEquals | 12788 | 9 | — | 0180-plot.js |
| lineItems | 12800 | 28 | — | 0180-plot.js |
| equal2dKey | 12832 | 1 | — | 0180-plot.js |
| equal2dFor | 12833 | 9 | — | 0180-plot.js |
| plotItems | 12842 | 7 | — | 0180-plot.js |
| itemDefines | 12852 | 1 | — | 0180-plot.js |
| boxKind | 12867 | 1 | — | 0180-plot.js |
| tRange | 12869 | 1 | — | 0180-plot.js |
| sampleCurve | 12871 | 27 | — | 0180-plot.js |
| marchCells | 12900 | 48 | — | 0180-plot.js |
| gridAxis | 12948 | 1 | — | 0180-plot.js |
| computeImplicit | 12950 | 50 | — | 0180-plot.js |
| implicitWindow | 13001 | 8 | — | 0180-plot.js |
| shownExpr | 13012 | 1 | — | 0180-plot.js |
| setItems | 13013 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13053 | 1 | — | 0190-sliders.js |
| sliderLetters | 13055 | 10 | — | 0190-sliders.js |
| withSliders | 13066 | 7 | — | 0190-sliders.js |
| sliderOf | 13076 | 9 | — | 0190-sliders.js |
| sliderSet | 13085 | 5 | — | 0190-sliders.js |
| sliderValues | 13090 | 5 | — | 0190-sliders.js |
| sliderShown | 13095 | 1 | — | 0190-sliders.js |
| sliderBox | 13098 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13226 | 22 | — | 0190-sliders.js |
| sliderGif | 13250 | 39 | — | 0190-sliders.js |
| frameWithBand | 13290 | 12 | — | 0190-sliders.js |
| closedCurve | 13304 | 6 | — | 0190-sliders.js |
| selfCrossings | 13316 | 35 | — | 0190-sliders.js |
| crossesItself | 13351 | 38 | — | 0190-sliders.js |
| overlapShare | 13392 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13428 | 1 | — | 0190-sliders.js |
| curveValue | 13429 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13445 | 23 | — | 0190-sliders.js |
| computeCurves | 13468 | 12 | — | 0190-sliders.js |
| curvesBox | 13481 | 8 | — | 0190-sliders.js |
| drawCurves | 13489 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13509 | 10 | — | 0190-sliders.js |
| openPlot | 13519 | 207 | — | 0190-sliders.js |
| openPlotWith | 13734 | 30 | — | 0190-sliders.js |
| askEngine | 13769 | 4 | — | 0190-sliders.js |
| askNumber | 13778 | 4 | — | 0190-sliders.js |
| askText | 13784 | 1 | — | 0190-sliders.js |
| withoutC | 13788 | 8 | — | 0190-sliders.js |
| applyPending | 13797 | 45 | — | 0190-sliders.js |
| compute | 13842 | 98 | — | 0190-sliders.js |
| autoView | 13940 | 50 | — | 0190-sliders.js |
| ctlRoom | 13991 | 4 | — | 0190-sliders.js |
| withoutRoom | 13996 | 5 | — | 0190-sliders.js |
| gifRoom | 14002 | 5 | — | 0190-sliders.js |
| niceStep | 14007 | 6 | — | 0190-sliders.js |
| engineNum | 14014 | 3 | — | 0190-sliders.js |
| fmt | 14018 | 7 | — | 0190-sliders.js |
| gridValues | 14027 | 8 | — | 0190-sliders.js |
| viewOk | 14036 | 4 | — | 0190-sliders.js |
| draw | 14040 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14151 | 27 | — | 0190-sliders.js |
| shortValue | 14180 | 10 | — | 0190-sliders.js |
| zoom | 14190 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14221 | 134 | — | 0190-sliders.js |
| showPoint | 14355 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14381 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14429 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14430 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14435 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14451 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14455 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14456 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14471 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14500 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14510 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14531 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14587 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14588 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14594 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14605 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14616 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14626 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14652 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14668 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14689 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14703 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14722 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14740 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14742 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14755 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14784 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14789 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14802 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14810 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14812 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14832 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14855 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14861 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14868 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14887 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14918 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14930 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14943 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14945 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14950 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14956 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14957 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14959 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14960 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14967 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14978 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15006 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15074 | 62 | — | 0230-area.js |
| syncAreaBox | 15137 | 8 | — | 0230-area.js |
| setAreaOpen | 15147 | 11 | — | 0230-area.js |
| revToggled | 15160 | 11 | — | 0230-area.js |
| revFailed | 15179 | 6 | — | 0230-area.js |
| revLit | 15185 | 1 | — | 0230-area.js |
| revTo3d | 15186 | 25 | — | 0230-area.js |
| revHint | 15213 | 13 | — | 0230-area.js |
| revReady | 15228 | 7 | — | 0230-area.js |
| buildShapes | 15239 | 27 | — | 0230-area.js |
| buildShapes2d | 15266 | 1 | — | 0230-area.js |
| drawShape2d | 15269 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15281 | 23 | — | 0230-area.js |
| areaG | 15304 | 1 | — | 0230-area.js |
| areaTyped | 15308 | 1 | — | 0230-area.js |
| areaPairChanged | 15309 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15381 | 16 | — | 0230-area.js |
| findCrossings | 15401 | 35 | — | 0230-area.js |
| crossingsOver | 15439 | 12 | — | 0230-area.js |
| niceNumber | 15453 | 14 | — | 0230-area.js |
| short | 15467 | 1 | — | 0230-area.js |
| numberPart | 15469 | 4 | — | 0230-area.js |
| splitRoots | 15474 | 8 | — | 0230-area.js |
| computeArea | 15485 | 11 | — | 0230-area.js |
| areaNotDrawn | 15497 | 10 | — | 0230-area.js |
| areaKey | 15508 | 4 | — | 0230-area.js |
| showAreaMode | 15512 | 7 | — | 0230-area.js |
| setAreaMode | 15519 | 11 | — | 0230-area.js |
| revealArea | 15531 | 9 | — | 0230-area.js |
| computeAreaOnly | 15541 | 75 | — | 0230-area.js |
| seriesY | 15618 | 11 | — | 0230-area.js |
| drawArea | 15629 | 88 | — | 0230-area.js |
| fmtK | 15718 | 5 | — | 0230-area.js |
| revState | 15724 | 4 | — | 0230-area.js |
| revUndoable | 15728 | 12 | — | 0230-area.js |
| revRestore | 15740 | 7 | — | 0230-area.js |
| revOpen | 15748 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15767 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15768 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15770 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15775 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15787 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15790 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15805 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15839 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15846 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15854 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15875 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15885 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15889 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15944 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15946 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16084 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16111 | 79 | — | 0240-solids-of-revolution.js |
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
| computeCurveSolid | 16671 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16836 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16854 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16857 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16881 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16901 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16908 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16933 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16946 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17012 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17125 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17160 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17173 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17203 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17225 | 1 | — | 0260-volume.js |
| shapeTo3d | 17227 | 7 | — | 0260-volume.js |
| buildVolume3d | 17234 | 143 | — | 0260-volume.js |
| volumeAuto | 17379 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17391 | 6 | — | 0260-volume.js |
| drawSphere | 17399 | 26 | — | 0260-volume.js |
| clearVolume | 17426 | 8 | — | 0260-volume.js |
| setVolumeShade | 17436 | 15 | — | 0260-volume.js |
| solidNow | 17459 | 7 | — | 0260-volume.js |
| showSolidValues | 17466 | 17 | — | 0260-volume.js |
| solidRefresh | 17484 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17489 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17496 | 30 | — | 0260-volume.js |
| volumeSetup | 17527 | 10 | — | 0260-volume.js |
| realRegion | 17547 | 10 | — | 0260-volume.js |
| findRealRegion | 17557 | 58 | — | 0260-volume.js |
| signChanges | 17616 | 9 | — | 0260-volume.js |
| polar | 17625 | 1 | — | 0260-volume.js |
| regionExpr | 17628 | 6 | — | 0260-volume.js |
| regionNumeric | 17636 | 10 | — | 0260-volume.js |
| regionDigits | 17647 | 1 | — | 0260-volume.js |
| regionExact | 17653 | 1 | — | 0260-volume.js |
| regionIntegral | 17656 | 9 | — | 0260-volume.js |
| aboutValue | 17666 | 1 | — | 0260-volume.js |
| computeVolume | 17669 | 32 | — | 0260-volume.js |
| encOffer | 17704 | 9 | — | 0260-volume.js |
| computeSurface | 17715 | 64 | — | 0260-volume.js |
| encD | 17802 | 1 | — | 0260-volume.js |
| encGrid | 17804 | 5 | — | 0260-volume.js |
| encParts | 17810 | 22 | — | 0260-volume.js |
| encEdge | 17834 | 14 | — | 0260-volume.js |
| nearSimples | 17849 | 12 | — | 0260-volume.js |
| nearSimple | 17861 | 1 | — | 0260-volume.js |
| shiftSq | 17863 | 1 | — | 0260-volume.js |
| encValues | 17865 | 1 | — | 0260-volume.js |
| encRound | 17867 | 39 | — | 0260-volume.js |
| encRect | 17908 | 33 | — | 0260-volume.js |
| encSum | 17943 | 28 | — | 0260-volume.js |
| encNumeric | 17973 | 6 | — | 0260-volume.js |
| encText | 17980 | 12 | — | 0260-volume.js |
| encExpr | 17994 | 13 | — | 0260-volume.js |
| encIntegral | 18009 | 20 | — | 0260-volume.js |
| encRegion | 18032 | 34 | — | 0260-volume.js |
| computeEnclosed | 18067 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18157 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18158 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18171 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18183 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18204 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18206 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18306 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18379 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18396 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18396 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18398 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18405 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18420 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18428 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18434 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18468 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18478 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18490 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18574 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18580 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18589 | 12 | — | 0270-regions-given-by-formulas.js |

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
| refineClips | 20096 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20154 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20157 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20186 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20264 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20295 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20336 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20381 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20388 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20394 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20403 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20408 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20414 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20415 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20416 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20420 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20421 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20422 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20430 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20482 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20506 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20563 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20593 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20624 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20648 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20655 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20710 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20717 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20928 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20947 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20990 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20993 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20994 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20996 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21000 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21006 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21121 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21170 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21190 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21325 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21338 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21395 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21516 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21681 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21724 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21924 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21945 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21947 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21958 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21977 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22008 | 1 | — | 0310-3d-plot-3.js |
| pp | 22010 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22013 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22020 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22030 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22037 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22075 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22115 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22123 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22130 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22160 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22162 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22169 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22186 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22200 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22275 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22390 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22460 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22489 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22542 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22567 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22626 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22638 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22890 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22894 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23677 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23690 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23711 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23742 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23963 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23965 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23975 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23977 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23981 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23987 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23998 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23999 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24012 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24045 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24059 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24079 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24102 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24126 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24147 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24162 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24182 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24208 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24218 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24242 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24255 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24281 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24818 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24824 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24826 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24845 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24903 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24907 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24913 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24921 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24933 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25137 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25140 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25143 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25144 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25145 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25171 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25178 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25190 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25199 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25219 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25242 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25248 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25252 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25271 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25309 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25353 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25387 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25389 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25390 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25396 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25398 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25410 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25423 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25435 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25446 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25465 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25478 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25500 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25507 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25519 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25524 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25569 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25597 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25612 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25649 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25717 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25937 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25962 | 14 | — | 0380-user-definitions.js |
| noteNames | 25977 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25993 | 27 | — | 0380-user-definitions.js |
| renameDef | 26024 | 9 | — | 0380-user-definitions.js |
| defsNow | 26034 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26040 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26056 | 1 | — | 0380-user-definitions.js |
| openDefs | 26057 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26201 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26209 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26228 | 9 | — | 0390-exchange-rates.js |
| openRates | 26237 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26271 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26281 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26282 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26291 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26302 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26312 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26356 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26377 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26389 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26402 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26415 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26416 | 28 | — | 0400-history-search-selection.js |
| selKey | 26449 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26450 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26474 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26499 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26507 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26536 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26544 | 12 | — | 0400-history-search-selection.js |
| selMore | 26556 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26629 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26634 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26646 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26647 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26663 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26672 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26697 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26722 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26736 | 7 | — | 0410-memory-keys.js |
| showMemory | 26743 | 9 | — | 0410-memory-keys.js |
| memOp | 26758 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26775 | 3 | — | 0410-memory-keys.js |
| memAdd | 26778 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26829 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26846 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26856 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26862 | 5 | — | 0420-what-is-new.js |
| closeNews | 26869 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26870 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26915 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26938 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26939 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26942 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26953 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26955 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26984 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26994 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26999 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27008 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27058 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27060 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27076 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27085 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27094 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27112 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27134 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27152 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27161 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27178 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27181 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27187 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27196 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27206 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27217 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27241 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27262 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27263 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27277 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27283 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27289 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27304 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27408 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27415 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27443 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27449 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27458 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27465 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27472 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27474 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27480 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27485 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27490 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27491 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27492 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27501 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27506 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27517 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27524 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27548 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27551 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27568 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27599 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27606 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27609 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27612 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27616 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27627 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27646 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27865 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27883 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27885 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27893 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27896 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27905 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27912 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27919 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27947 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27948 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27952 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27964 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27978 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28040 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28073 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28161 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28174 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28207 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28271 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28273 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28311 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28318 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28325 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28334 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28334 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28336 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28337 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28338 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28340 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28342 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28355 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28359 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28360 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28364 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28423 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28433 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28443 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28541 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28615 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28664 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28738 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28778 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28784 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28842 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28849 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28851 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28873 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28879 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28925 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28944 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28950 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28956 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29002 | 1 | — | 0450-conversion.js |
| fuelFrom | 29003 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29006 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29025 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29027 | 5 | — | 0460-statistics-1.js |
| statNum | 29033 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29048 | 5 | — | 0460-statistics-1.js |
| statVal | 29057 | 4 | — | 0460-statistics-1.js |
| statPlain | 29069 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29080 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29092 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29104 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29117 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29124 | 4 | — | 0460-statistics-1.js |
| statMedian | 29134 | 1 | — | 0460-statistics-1.js |
| statSum | 29138 | 5 | — | 0460-statistics-1.js |
| statOne | 29144 | 17 | — | 0460-statistics-1.js |
| allSame | 29164 | 1 | — | 0460-statistics-1.js |
| statLine | 29167 | 17 | — | 0460-statistics-1.js |
| statR2 | 29186 | 10 | — | 0460-statistics-1.js |
| statModels | 29197 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29316 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29326 | 14 | — | 0460-statistics-1.js |
| slipKey | 29368 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29370 | 155 | — | 0460-statistics-1.js |
| importDecode | 29540 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29557 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29578 | 7 | — | 0460-statistics-1.js |
| importParse | 29586 | 33 | — | 0460-statistics-1.js |
| importFailText | 29619 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29630 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29645 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29720 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29744 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29750 | 2 | — | 0460-statistics-1.js |
| noteWord | 29754 | 1 | — | 0460-statistics-1.js |
| noteUses | 29756 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29770 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30441 | 9 | — | 0460-statistics-1.js |
| DISTS | 30451 | 7 | — | 0460-statistics-1.js |
| distCheck | 30460 | 7 | — | 0460-statistics-1.js |
| distPdf | 30468 | 14 | — | 0460-statistics-1.js |
| distMoments | 30503 | 7 | — | 0470-statistics-2.js |
| distRange | 30510 | 8 | — | 0470-statistics-2.js |
| distExpr | 30524 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30541 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30584 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30612 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30628 | 8 | — | 0470-statistics-2.js |
| tickNum | 30636 | 1 | — | 0470-statistics-2.js |
| binStep | 30640 | 10 | — | 0470-statistics-2.js |
| statPoly | 30651 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30672 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30674 | 1 | — | 0470-statistics-2.js |
| statsNow | 30680 | 1 | — | 0470-statistics-2.js |
| statsWith | 30687 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30699 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30722 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30736 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31474 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31861 | 1 | — | 0480-tools-1.js |
| toolMatches | 31862 | 6 | — | 0480-tools-1.js |
| toolTexts | 31873 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31886 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31895 | 4 | — | 0480-tools-1.js |
| toolMoment | 31904 | 1 | — | 0480-tools-1.js |
| toolCopy | 31905 | 1 | — | 0480-tools-1.js |
| toolKeep | 31906 | 1 | — | 0480-tools-1.js |
| toolMemo | 31908 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31909 | 1 | — | 0480-tools-1.js |
| itApi | 31910 | 8 | — | 0480-tools-1.js |
| loadCAD | 31919 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31925 | 4 | — | 0480-tools-1.js |
| cadApi | 31929 | 12 | — | 0480-tools-1.js |
| openCAD | 31941 | 4 | — | 0480-tools-1.js |
| pickCad | 31947 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31972 | 8 | — | 0480-tools-1.js |
| cadArrived | 31980 | 26 | — | 0480-tools-1.js |
| loadAR | 32007 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32010 | 4 | — | 0480-tools-1.js |
| arApi | 32016 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32023 | 3 | — | 0480-tools-1.js |
| loadTech | 32029 | 4 | — | 0480-tools-1.js |
| jsonOf | 32033 | 1 | — | 0480-tools-1.js |
| techApi | 32034 | 23 | — | 0480-tools-1.js |
| openTech | 32057 | 3 | — | 0480-tools-1.js |
| addToolLine | 32062 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32076 | 1 | — | 0480-tools-1.js |
| itKindOf | 32081 | 15 | — | 0480-tools-1.js |
| itWork | 32096 | 4 | — | 0480-tools-1.js |
| itPreview | 32101 | 8 | — | 0480-tools-1.js |
| itCommit | 32110 | 8 | — | 0480-tools-1.js |
| updateItBand | 32121 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32137 | 3 | — | 0480-tools-1.js |
| useTool | 32140 | 11 | — | 0480-tools-1.js |
| toolRow | 32151 | 5 | — | 0480-tools-1.js |
| openTools | 32156 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32222 | 2 | — | 0480-tools-1.js |
| PV | 32225 | 23 | — | 0480-tools-1.js |
| PHYS | 32250 | 144 | — | 0480-tools-1.js |
| sigDigits | 32395 | 8 | — | 0480-tools-1.js |
| sigRound | 32405 | 13 | — | 0480-tools-1.js |
| unitShow | 32419 | 1 | — | 0480-tools-1.js |
| supNum | 32420 | 1 | — | 0480-tools-1.js |
| unitDim | 32423 | 8 | — | 0480-tools-1.js |
| physValue | 32433 | 15 | — | 0480-tools-1.js |
| physParse | 32449 | 6 | — | 0480-tools-1.js |
| physSolve | 32456 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32497 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32698 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32699 | 1 | — | 0480-tools-1.js |
| prRng | 32702 | 5 | — | 0480-tools-1.js |
| prGcd | 32707 | 1 | — | 0480-tools-1.js |
| prQ | 32708 | 1 | — | 0480-tools-1.js |
| prQtext | 32709 | 1 | — | 0480-tools-1.js |
| prPoly | 32712 | 9 | — | 0480-tools-1.js |
| prMake | 32722 | 75 | — | 0480-tools-1.js |
| prSteps | 32798 | 1 | — | 0480-tools-1.js |
| prAsk | 32799 | 6 | — | 0480-tools-1.js |
| prAnswer | 32806 | 8 | — | 0480-tools-1.js |
| prParts | 32815 | 7 | — | 0480-tools-1.js |
| prJudge | 32823 | 23 | — | 0480-tools-1.js |
| prHint | 32847 | 11 | — | 0480-tools-1.js |
| prRedo | 32858 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32859 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32860 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32864 | 2 | — | 0480-tools-1.js |
| prIsIT | 32866 | 1 | — | 0480-tools-1.js |
| prSub | 32867 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32868 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32869 | 76 | — | 0480-tools-1.js |
| prAskIT | 32945 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32971 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32983 | 18 | — | 0480-tools-1.js |
| prHintIT | 33002 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33030 | 32 | — | 0480-tools-1.js |
| itGoName | 33178 | 6 | — | 0490-tools-2.js |
| itGo | 33184 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33189 | 23 | — | 0490-tools-2.js |
| openITIndex | 33212 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33226 | 13 | — | 0490-tools-2.js |
| prPrint | 33239 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33249 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33359 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33443 | 1 | — | 0490-tools-2.js |
| cardOf | 33452 | 1 | — | 0490-tools-2.js |
| levelName | 33453 | 1 | — | 0490-tools-2.js |
| openLearn | 33454 | 30 | — | 0490-tools-2.js |
| cardGraph | 33485 | 34 | — | 0490-tools-2.js |
| cardExample | 33523 | 18 | — | 0490-tools-2.js |
| cardSection | 33541 | 1 | — | 0490-tools-2.js |
| symLearned | 33558 | 1 | — | 0490-tools-2.js |
| symDictInto | 33559 | 26 | — | 0490-tools-2.js |
| symExample | 33589 | 7 | — | 0490-tools-2.js |
| symSlider | 33597 | 25 | — | 0490-tools-2.js |
| openSymCard | 33623 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33650 | 33 | — | 0490-tools-2.js |
| openCard | 33684 | 34 | — | 0490-tools-2.js |
| autoArgs | 33719 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33729 | 27 | — | 0490-tools-2.js |
| keyWhere | 33760 | 8 | — | 0490-tools-2.js |
| howShown | 33768 | 1 | — | 0490-tools-2.js |
| howGo | 33769 | 1 | — | 0490-tools-2.js |
| howRow | 33770 | 9 | — | 0490-tools-2.js |
| cardForLine | 33780 | 24 | — | 0490-tools-2.js |
| cardKeys | 33805 | 1 | — | 0490-tools-2.js |
| cardHow | 33810 | 7 | — | 0490-tools-2.js |
| lsE | 33818 | 1 | — | 0490-tools-2.js |
| lsS | 33819 | 1 | — | 0490-tools-2.js |
| ownText | 33821 | 1 | — | 0490-tools-2.js |
| lessonFill | 33832 | 10 | — | 0490-tools-2.js |
| prHow | 33844 | 1 | — | 0490-tools-2.js |
| unitSheet | 33847 | 10 | — | 0490-tools-2.js |
| newestLine | 33860 | 1 | — | 0490-tools-2.js |
| openToolId | 33861 | 1 | — | 0490-tools-2.js |
| open3dTry | 33862 | 7 | — | 0490-tools-2.js |
| needLine | 33869 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33870 | 36 | — | 0490-tools-2.js |
| openAppCard | 33906 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33925 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33930 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33938 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33950 | 8 | — | 0500-lists.js |
| openLists | 33958 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33968 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34035 | 2 | — | 0510-result-actions.js |
| copyActs | 34037 | 1 | — | 0510-result-actions.js |
| valueSheet | 34038 | 6 | — | 0510-result-actions.js |
| resultSheet | 34052 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34065 | 7 | — | 0510-result-actions.js |
| keepResult | 34079 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34252 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34457 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34494 | 11 | — | 0520-settings.js |
| fitBar | 34511 | 8 | — | 0520-settings.js |
| fitEntry | 34529 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34545 | 10 | — | 0520-settings.js |
| precisionSheet | 34556 | 14 | — | 0520-settings.js |
| cycle | 34570 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34596 | 5 | — | 0530-about.js |
| shareApp | 34602 | 6 | — | 0530-about.js |
| sendFeedback | 34610 | 9 | — | 0530-about.js |
| openAbout | 34619 | 51 | — | 0530-about.js |
| loadLicenses | 34671 | 10 | — | 0530-about.js |
| openLicenses | 34681 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34711 | 1 | — | 0540-pro.js |
| proPrompt | 34717 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34754 | 5 | — | 0540-pro.js |
| openTerms | 34762 | 1 | — | 0540-pro.js |
| cautionLine | 34768 | 4 | — | 0540-pro.js |
| joinSentences | 34773 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34778 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34790 | 1 | — | 0540-pro.js |
| PRO_LINE | 34792 | 24 | — | 0540-pro.js |
| PRO_INFO | 34817 | 32 | — | 0540-pro.js |
| proFeatures | 34853 | 7 | — | 0540-pro.js |
| proIco | 34883 | 6 | — | 0540-pro.js |
| freeFeatures | 34890 | 6 | — | 0540-pro.js |
| openPro | 34896 | 7 | — | 0540-pro.js |
| proStrip | 34907 | 18 | — | 0540-pro.js |
| fillPro | 34925 | 78 | — | 0540-pro.js |
| buyPro | 35003 | 4 | — | 0540-pro.js |
| restorePro | 35007 | 5 | — | 0540-pro.js |
| proChanged | 35013 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35029 | 30 | — | 0550-export.js |
| plainNumber | 35064 | 4 | — | 0550-export.js |
| clearHistImport | 35076 | 4 | histImport | 0550-export.js |
| importHistory | 35080 | 6 | histImport | 0550-export.js |
| csvContext | 35101 | 6 | — | 0550-export.js |
| readContext | 35107 | 13 | — | 0550-export.js |
| mapSnapshot | 35120 | 1 | — | 0550-export.js |
| fitFormOk | 35125 | 1 | — | 0550-export.js |
| histArith | 35131 | 28 | — | 0550-export.js |
| histValueOk | 35159 | 1 | — | 0550-export.js |
| histDec | 35167 | 1 | — | 0550-export.js |
| histKindCell | 35175 | 1 | — | 0550-export.js |
| histValueCell | 35182 | 1 | — | 0550-export.js |
| histSolFits | 35185 | 9 | — | 0550-export.js |
| histValueFits | 35197 | 21 | — | 0550-export.js |
| histToolFromFile | 35222 | 15 | — | 0550-export.js |
| histKeyExpr | 35238 | 1 | — | 0550-export.js |
| histFromComma | 35240 | 7 | — | 0550-export.js |
| histFromFile | 35251 | 6 | — | 0550-export.js |
| histExprFromFile | 35260 | 4 | — | 0550-export.js |
| histMinute | 35266 | 1 | — | 0550-export.js |
| histFileSame | 35279 | 23 | — | 0550-export.js |
| histAnswerKey | 35305 | 6 | — | 0550-export.js |
| histSameLine | 35314 | 2 | — | 0550-export.js |
| renumberRead | 35320 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35335 | 6 | — | 0550-export.js |
| parseHistoryFile | 35342 | 91 | — | 0550-export.js |
| histCsvKey | 35458 | 1 | — | 0550-export.js |
| readHistoryFile | 35467 | 85 | histPinned | 0550-export.js |
| historyFileText | 35556 | 1 | — | 0550-export.js |
| exportHistory | 35559 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35590 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35595 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35603 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35613 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35619 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35628 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35646 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35676 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35699 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35706 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35741 | 7 | — | 0570-back-pause.js |
| resetKeys | 35752 | 5 | — | 0570-back-pause.js |
| resetSheet | 35757 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35782 | 12 | — | 0570-back-pause.js |
| undoReady | 35796 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35800 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35802 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35805 | 7 | — | 0570-back-pause.js |
| resetAll | 35812 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35842 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35851 | 23 | — | 0570-back-pause.js |
| defsOf | 35874 | 1 | — | 0570-back-pause.js |
| namesGone | 35876 | 10 | — | 0570-back-pause.js |
| putBackLater | 35889 | 7 | — | 0570-back-pause.js |
| lostSheet | 35898 | 10 | — | 0570-back-pause.js |
| resetUndo | 35908 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35969 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35978 | 4 | — | 0570-back-pause.js |
| plainObj | 35982 | 1 | — | 0570-back-pause.js |
| keptInner | 35984 | 1 | — | 0570-back-pause.js |
| nameOk | 35986 | 1 | — | 0570-back-pause.js |
| textOk | 35987 | 1 | — | 0570-back-pause.js |
| defVarOk | 35988 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35989 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35992 | 2 | — | 0570-back-pause.js |
| backupValue | 35995 | 57 | — | 0570-back-pause.js |
| backupCheck | 36055 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36104 | 4 | — | 0570-back-pause.js |
| utf8Size | 36129 | 10 | — | 0570-back-pause.js |
| megabytes | 36139 | 1 | — | 0570-back-pause.js |
| groupedInt | 36140 | 1 | — | 0570-back-pause.js |
| backupOver | 36142 | 35 | — | 0570-back-pause.js |
| backupData | 36178 | 24 | — | 0570-back-pause.js |
| backupExport | 36202 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36239 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36253 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36271 | 13 | — | 0570-back-pause.js |
| backupArrived | 36285 | 7 | — | 0570-back-pause.js |
| backupSheet | 36293 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36323 | 1 | — | 0570-back-pause.js |
| defineEach | 36325 | 12 | — | 0570-back-pause.js |
| backupApply | 36337 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36388 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36389 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36422 | 3 | — | 0580-boot.js |
| activeSkin | 36425 | 1 | — | 0580-boot.js |
| skinFace | 36427 | 6 | — | 0580-boot.js |
| openSettingAt | 36434 | 8 | — | 0580-boot.js |
| openThemes | 36443 | 5 | — | 0580-boot.js |
| closeSkinTip | 36453 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36454 | 21 | skinTip | 0580-boot.js |
| tellBars | 36478 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36488 | 7 | — | 0580-boot.js |
| addKeyHint | 36496 | 4 | — | 0580-boot.js |
| syncKeyHints | 36500 | 6 | — | 0580-boot.js |
| fitKeyHints | 36508 | 13 | — | 0580-boot.js |
| applyTheme | 36522 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36553 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36577 | 20 | — | 0580-boot.js |
| chooseLanguage | 36600 | 5 | — | 0580-boot.js |
| langAutoLabel | 36606 | 5 | — | 0580-boot.js |
| langAutoNote | 36611 | 1 | — | 0580-boot.js |
| setLanguage | 36612 | 25 | — | 0580-boot.js |
| boot | 36661 | 28 | — | 0580-boot.js |
| startupMark | 36694 | 8 | — | 0580-boot.js |
| startEngine | 36702 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
