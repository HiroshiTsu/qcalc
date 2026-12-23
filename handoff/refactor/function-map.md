# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,648、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22769 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30655 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29686 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24156 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5034 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22513 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25592 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27553 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13390 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34165 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16323 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24808 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21599 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32416 | 187 | tools | 0480-tools-1.js |
| openWhole | 8785 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18917 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31393 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20592 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19683 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16546 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21391 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29286 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11127 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32169 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16066 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17109 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25945 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4513 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15818 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14093 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11288 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1724 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2716 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27787 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10515 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1731 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2221 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2457 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26115 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7914 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2681 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26243 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29559 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1728 | 47 | 2 | keepLine, releaseKept |
| histSel | 1706 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1733 | 7 | 2 | liveCell, liveCellOff |
| page | 2015 | 7 | 2 | setPage, settingsChanged |
| sugData | 12211 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1708 | 5 | 2 | memAdd, memOp |
| backupTip | 36276 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1706 | 4 | 2 | closeNews, showNews |
| fromBand | 1734 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5003 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5003 | 3 | 2 | commit, commitWork |
| skinTip | 36341 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1706 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1733 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1804 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1732 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5003 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11665 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12211 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34986 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3290 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2265 | 6 | 1 | foldKeys |
| dualKeys | 2221 | 5 | 1 | applyDualKeys |
| histTouching | 1747 | 4 | 1 | histTouchEnd |
| rpnKeys | 2174 | 4 | 1 | buildKeypad |
| digitsSeen | 26991 | 4 | 1 | digitsMark |
| histReveal | 1737 | 3 | 1 | revealHistLine |
| pinch | 1864 | 3 | 1 | bindPinch |
| engineName | 34499 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1732 | 2 | 1 | showPreview |
| progEl | 2393 | 2 | 1 | progBand |
| previewTimer | 3290 | 2 | 1 | exprChanged |
| busyTimer | 5003 | 2 | 1 | commitWork |
| flashTimer | 5316 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 9 | — | 0050-number-format.js |
| mathSource | 1020 | 13 | — | 0050-number-format.js |
| commaMath | 1034 | 17 | — | 0050-number-format.js |
| decSign | 1052 | 1 | — | 0050-number-format.js |
| digitSpaces | 1064 | 23 | — | 0050-number-format.js |
| groupedRun | 1090 | 11 | — | 0050-number-format.js |
| barsProblem | 1104 | 5 | — | 0050-number-format.js |
| formatProblem | 1110 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1158 | 8 | — | 0060-pro.js |
| proOffered | 1166 | 1 | — | 0060-pro.js |
| hasPro | 1167 | 1 | — | 0060-pro.js |
| proGate | 1238 | 6 | — | 0060-pro.js |
| maxPrecision | 1244 | 1 | — | 0060-pro.js |
| try3dLeft | 1254 | 4 | — | 0060-pro.js |
| can3d | 1258 | 1 | — | 0060-pro.js |
| may3d | 1260 | 1 | — | 0060-pro.js |
| open3dOk | 1262 | 6 | — | 0060-pro.js |
| startTry3d | 1268 | 6 | — | 0060-pro.js |
| endTry3d | 1275 | 7 | — | 0060-pro.js |
| showTry3d | 1282 | 1 | — | 0060-pro.js |
| trycadLeft | 1287 | 1 | — | 0060-pro.js |
| trycadMark | 1291 | 1 | — | 0060-pro.js |
| trycadWasOn | 1292 | 1 | — | 0060-pro.js |
| cadOk | 1293 | 12 | — | 0060-pro.js |
| endTrycad | 1305 | 6 | — | 0060-pro.js |
| left3d | 1313 | 6 | — | 0060-pro.js |
| reviewApi | 1343 | 4 | — | 0060-pro.js |
| reviewRec | 1347 | 1 | — | 0060-pro.js |
| installTime | 1355 | 6 | — | 0060-pro.js |
| reviewWhy | 1362 | 22 | — | 0060-pro.js |
| reviewMoment | 1385 | 6 | — | 0060-pro.js |
| askReview | 1391 | 6 | — | 0060-pro.js |
| reviewNote | 1397 | 1 | — | 0060-pro.js |
| noteUse | 1403 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1408 | 9 | — | 0060-pro.js |
| reviewDone | 1418 | 7 | — | 0060-pro.js |
| decimalsOnly | 1432 | 1 | — | 0060-pro.js |
| optsFor | 1433 | 4 | — | 0060-pro.js |
| addNotes | 1440 | 4 | — | 0060-pro.js |
| exactBeside | 1447 | 4 | — | 0060-pro.js |
| plainerForms | 1451 | 17 | — | 0060-pro.js |
| engineOpts | 1468 | 7 | — | 0060-pro.js |
| timeLimit | 1498 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1516 | 14 | — | 0070-history.js |
| histLineCheck | 1556 | 16 | — | 0070-history.js |
| validAnsNo | 1572 | 1 | — | 0070-history.js |
| histNoOf | 1590 | 1 | — | 0070-history.js |
| numberLines | 1593 | 6 | histNo | 0070-history.js |
| ansSkip | 1607 | 1 | — | 0070-history.js |
| setAnsNos | 1616 | 4 | ansNos | 0070-history.js |
| ansOf | 1622 | 13 | — | 0070-history.js |
| ansFollowHistory | 1637 | 12 | — | 0070-history.js |
| ansNowIndex | 1650 | 6 | — | 0070-history.js |
| ansNowAt | 1657 | 6 | — | 0070-history.js |
| toAsk | 1678 | 1 | — | 0070-history.js |
| askUses | 1679 | 16 | — | 0070-history.js |
| saveHistoryNow | 1696 | 1 | — | 0070-history.js |
| trimHistory | 1699 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1758 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1764 | 1 | — | 0080-elements-1.js |
| histUser | 1765 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1766 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1792 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1807 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1818 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1840 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1846 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1865 | 1 | — | 0080-elements-1.js |
| pinchApply | 1868 | 9 | — | 0080-elements-1.js |
| freezeLong | 1881 | 9 | — | 0080-elements-1.js |
| thawLong | 1890 | 1 | — | 0080-elements-1.js |
| bindPinch | 1891 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2001 | 1 | — | 0080-elements-1.js |
| makeKey | 2040 | 44 | — | 0080-elements-1.js |
| bindPress | 2087 | 26 | — | 0080-elements-1.js |
| openVarPop | 2116 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2130 | 1 | — | 0080-elements-1.js |
| symPage | 2134 | 23 | — | 0080-elements-1.js |
| symFields | 2158 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2175 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2223 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2246 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2247 | 12 | — | 0080-elements-1.js |
| foldKeys | 2266 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2282 | 35 | — | 0080-elements-1.js |
| setPage | 2317 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2330 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2343 | 9 | — | 0080-elements-1.js |
| progOn | 2363 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2364 | 4 | — | 0080-elements-1.js |
| progType | 2369 | 7 | — | 0080-elements-1.js |
| progInt | 2377 | 5 | — | 0080-elements-1.js |
| progParts | 2382 | 11 | — | 0080-elements-1.js |
| progBand | 2394 | 10 | progEl | 0080-elements-1.js |
| progSave | 2404 | 1 | — | 0080-elements-1.js |
| rpnClean | 2420 | 10 | — | 0080-elements-1.js |
| rpnItem | 2431 | 8 | — | 0080-elements-1.js |
| rpnLine | 2440 | 1 | — | 0080-elements-1.js |
| rpnFill | 2442 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2449 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2456 | 1 | — | 0080-elements-1.js |
| rpnSave | 2458 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2459 | 1 | — | 0080-elements-1.js |
| rpnKey | 2463 | 7 | — | 0080-elements-1.js |
| rpnArg | 2473 | 14 | — | 0080-elements-1.js |
| rpnWork | 2490 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2500 | 1 | — | 0080-elements-1.js |
| rpnTake | 2501 | 15 | — | 0080-elements-1.js |
| rpnOp | 2516 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2541 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2552 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2563 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2569 | 7 | — | 0080-elements-1.js |
| rpnShown | 2580 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2593 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2624 | 6 | — | 0080-elements-1.js |
| progRefresh | 2631 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2636 | 37 | — | 0080-elements-1.js |
| offerUndo | 2682 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2687 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2705 | 8 | — | 0080-elements-1.js |
| tgt | 2717 | 1 | — | 0080-elements-1.js |
| targetChanged | 2718 | 1 | — | 0080-elements-1.js |
| boxSelected | 2720 | 1 | — | 0080-elements-1.js |
| insert | 2721 | 32 | — | 0080-elements-1.js |
| naturalKey | 2758 | 17 | — | 0080-elements-1.js |
| naturalMove | 2777 | 11 | — | 0080-elements-1.js |
| mlOn | 2795 | 1 | — | 0080-elements-1.js |
| mlSetup | 2806 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2835 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2837 | 1 | — | 0080-elements-1.js |
| mlFromField | 2840 | 12 | — | 0080-elements-1.js |
| mlChanged | 2853 | 12 | — | 0080-elements-1.js |
| mlWords | 2866 | 5 | — | 0080-elements-1.js |
| mlTeX | 2876 | 15 | — | 0080-elements-1.js |
| mlInsert | 2892 | 11 | — | 0080-elements-1.js |
| mlAction | 2904 | 9 | — | 0080-elements-1.js |
| action | 2913 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3003 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3121 | 14 | — | 0080-elements-1.js |
| autosize | 3135 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3157 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3164 | 15 | — | 0080-elements-1.js |
| revealX | 3179 | 15 | — | 0080-elements-1.js |
| focusExpr | 3194 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3212 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3245 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3263 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3274 | 6 | — | 0090-elements-2.js |
| normalizeField | 3280 | 7 | — | 0090-elements-2.js |
| noteField | 3297 | 9 | — | 0090-elements-2.js |
| stepField | 3306 | 13 | — | 0090-elements-2.js |
| syncTyping | 3321 | 1 | — | 0090-elements-2.js |
| exprChanged | 3322 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3343 | 1 | — | 0090-elements-2.js |
| asRead | 3344 | 1 | — | 0090-elements-2.js |
| treeProblem | 3346 | 16 | — | 0090-elements-2.js |
| isOpen | 3363 | 1 | — | 0090-elements-2.js |
| updateMathView | 3367 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3397 | 8 | — | 0090-elements-2.js |
| mathMarks | 3408 | 9 | — | 0090-elements-2.js |
| naturalSource | 3420 | 8 | — | 0090-elements-2.js |
| revealAt | 3428 | 10 | — | 0090-elements-2.js |
| revealIn | 3439 | 5 | — | 0090-elements-2.js |
| inputNotes | 3476 | 74 | — | 0090-elements-2.js |
| withNotes | 3552 | 10 | — | 0090-elements-2.js |
| previewFor | 3564 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3589 | 9 | — | 0090-elements-2.js |
| previewRefs | 3601 | 9 | — | 0090-elements-2.js |
| runPreview | 3610 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3647 | 16 | — | 0090-elements-2.js |
| shownText | 3664 | 6 | — | 0090-elements-2.js |
| displayResult | 3670 | 6 | — | 0090-elements-2.js |
| copyResultText | 3678 | 5 | — | 0090-elements-2.js |
| latexOf | 3686 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3720 | 20 | — | 0090-elements-2.js |
| ungroupText | 3742 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3748 | 4 | — | 0090-elements-2.js |
| resultText | 3752 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3763 | 40 | — | 0090-elements-2.js |
| supText | 3816 | 1 | — | 0090-elements-2.js |
| topApprox | 3818 | 13 | — | 0090-elements-2.js |
| resultLines | 3832 | 7 | — | 0090-elements-2.js |
| hasUnits | 3840 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3846 | 7 | — | 0090-elements-2.js |
| numberNodes | 3856 | 41 | — | 0090-elements-2.js |
| plainInto | 3898 | 14 | — | 0090-elements-2.js |
| groupText | 3918 | 14 | — | 0090-elements-2.js |
| mathWords | 3936 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4000 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4031 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4068 | 7 | — | 0090-elements-2.js |
| showResult | 4075 | 20 | — | 0090-elements-2.js |
| showReply | 4095 | 1 | — | 0090-elements-2.js |
| fitLines | 4098 | 33 | — | 0090-elements-2.js |
| isMathWord | 4134 | 1 | — | 0090-elements-2.js |
| mathResult | 4137 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4277 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4278 | 6 | — | 0090-elements-2.js |
| localMessage | 4284 | 13 | — | 0090-elements-2.js |
| sayable | 4305 | 1 | — | 0090-elements-2.js |
| POLE | 4306 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4307 | 1 | — | 0090-elements-2.js |
| typedCall | 4309 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4313 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4324 | 1 | — | 0100-giac-1.js |
| casKind | 4328 | 4 | — | 0100-giac-1.js |
| lateReply | 4332 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4334 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4345 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4346 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4356 | 7 | — | 0100-giac-1.js |
| casHint | 4364 | 13 | — | 0100-giac-1.js |
| casLoad | 4380 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4384 | 9 | — | 0100-giac-1.js |
| casFailText | 4395 | 1 | — | 0100-giac-1.js |
| casPlain | 4402 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4403 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4408 | 6 | — | 0100-giac-1.js |
| casChecks | 4417 | 1 | — | 0100-giac-1.js |
| casSame | 4418 | 1 | — | 0100-giac-1.js |
| casClose | 4418 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4419 | 1 | — | 0100-giac-1.js |
| casCheck | 4419 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4426 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4456 | 21 | — | 0100-giac-1.js |
| casAngled | 4482 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4488 | 12 | — | 0100-giac-1.js |
| casSigned | 4503 | 9 | — | 0100-giac-1.js |
| casTry | 4513 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4659 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4682 | 64 | — | 0100-giac-1.js |
| whyNone | 4747 | 6 | — | 0100-giac-1.js |
| topArgs | 4754 | 10 | — | 0100-giac-1.js |
| orderNote | 4766 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4769 | 1 | — | 0100-giac-1.js |
| engineForm | 4770 | 1 | — | 0100-giac-1.js |
| exactAgain | 4781 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4792 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4830 | 15 | — | 0100-giac-1.js |
| quantityName | 4845 | 1 | — | 0100-giac-1.js |
| dimText | 4847 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4859 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4864 | 25 | — | 0100-giac-1.js |
| showPreview | 4897 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4909 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4910 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4911 | 36 | — | 0100-giac-1.js |
| inchHint | 4950 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4961 | 1 | — | 0100-giac-1.js |
| symbolNote | 4964 | 20 | — | 0100-giac-1.js |
| inchNote | 4984 | 11 | — | 0100-giac-1.js |
| cutMessage | 4996 | 6 | — | 0100-giac-1.js |
| commit | 5015 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5031 | 3 | — | 0100-giac-1.js |
| commitWork | 5034 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5310 | 1 | — | 0100-giac-1.js |
| keptStale | 5311 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5313 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5317 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5324 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5370 | 19 | — | 0100-giac-1.js |
| releaseKept | 5391 | 31 | kept | 0100-giac-1.js |
| keptCut | 5428 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5479 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5503 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5513 | 16 | — | 0100-giac-1.js |
| definitionMade | 5529 | 24 | — | 0100-giac-1.js |
| setInput | 5553 | 11 | — | 0100-giac-1.js |
| hasAns | 5570 | 1 | — | 0110-giac-2.js |
| ansResolved | 5571 | 14 | — | 0110-giac-2.js |
| ansAgain | 5590 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5614 | 7 | — | 0110-giac-2.js |
| announce | 5646 | 7 | — | 0110-giac-2.js |
| formBoxes | 5679 | 1 | — | 0110-giac-2.js |
| cfRow | 5681 | 1 | — | 0110-giac-2.js |
| cfCol | 5682 | 1 | — | 0110-giac-2.js |
| cfOp | 5683 | 1 | — | 0110-giac-2.js |
| cfBig | 5684 | 1 | — | 0110-giac-2.js |
| cfT | 5685 | 1 | — | 0110-giac-2.js |
| cfLbl | 5686 | 1 | — | 0110-giac-2.js |
| textWidth | 5786 | 1 | — | 0110-giac-2.js |
| cfTeX | 5788 | 1 | — | 0110-giac-2.js |
| renderTeX | 5789 | 4 | — | 0110-giac-2.js |
| scanBox | 5797 | 11 | — | 0110-giac-2.js |
| boxText | 5809 | 5 | — | 0110-giac-2.js |
| isName | 5814 | 1 | — | 0110-giac-2.js |
| asUnknown | 5817 | 5 | — | 0110-giac-2.js |
| formUnknown | 5825 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5827 | 9 | — | 0110-giac-2.js |
| formVar | 5837 | 5 | — | 0110-giac-2.js |
| formValue | 5842 | 10 | — | 0110-giac-2.js |
| eqNames | 5853 | 4 | — | 0110-giac-2.js |
| countEq | 5857 | 1 | — | 0110-giac-2.js |
| formProblems | 5859 | 36 | — | 0110-giac-2.js |
| formMissing | 5896 | 9 | — | 0110-giac-2.js |
| openForm | 5906 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6029 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6091 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6115 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6165 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6169 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6204 | 7 | — | 0110-giac-2.js |
| showCellPos | 6211 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6216 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6245 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6255 | 1 | — | 0110-giac-2.js |
| buildEquations | 6256 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6290 | 2 | — | 0110-giac-2.js |
| removeEquation | 6292 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6303 | 6 | — | 0110-giac-2.js |
| eqSide | 6310 | 5 | — | 0110-giac-2.js |
| solveExpr | 6315 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6329 | 4 | — | 0110-giac-2.js |
| closeForm | 6333 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6345 | 4 | — | 0110-giac-2.js |
| focusBox | 6352 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6361 | 11 | — | 0110-giac-2.js |
| formEnter | 6375 | 17 | — | 0110-giac-2.js |
| formChanged | 6392 | 68 | — | 0110-giac-2.js |
| revealResult | 6464 | 14 | — | 0110-giac-2.js |
| formInsert | 6479 | 17 | — | 0110-giac-2.js |
| formCalculate | 6496 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6529 | 8 | — | 0110-giac-2.js |
| formRestore | 6537 | 8 | — | 0110-giac-2.js |
| formRemember | 6546 | 19 | — | 0110-giac-2.js |
| keepDraft | 6568 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6573 | 5 | — | 0110-giac-2.js |
| formStep | 6579 | 14 | — | 0110-giac-2.js |
| formClear | 6593 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6604 | 23 | — | 0110-giac-2.js |
| matrixCells | 6628 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6638 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6651 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6668 | 11 | — | 0110-giac-2.js |
| pasteValue | 6681 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6689 | 10 | — | 0110-giac-2.js |
| pastedValues | 6700 | 12 | — | 0110-giac-2.js |
| pasteText | 6714 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6720 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6787 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6796 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6825 | 27 | — | 0110-giac-2.js |
| parseBlock | 6852 | 17 | — | 0110-giac-2.js |
| formPaste | 6869 | 42 | — | 0110-giac-2.js |
| splitTop | 6913 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6924 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6967 | 9 | — | 0110-giac-2.js |
| hasX | 6982 | 1 | — | 0110-giac-2.js |
| r6 | 6983 | 1 | — | 0110-giac-2.js |
| eqVars | 6984 | 4 | — | 0110-giac-2.js |
| formGraphable | 6988 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7008 | 12 | — | 0110-giac-2.js |
| around | 7020 | 1 | — | 0110-giac-2.js |
| pairText | 7021 | 1 | — | 0110-giac-2.js |
| formGraph | 7022 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7106 | 11 | — | 0120-giac-3.js |
| plotSystem | 7118 | 15 | — | 0120-giac-3.js |
| matrixRows | 7144 | 15 | — | 0120-giac-3.js |
| graphRoute | 7159 | 39 | — | 0120-giac-3.js |
| graphOf | 7198 | 23 | — | 0120-giac-3.js |
| graphLabel | 7222 | 2 | — | 0120-giac-3.js |
| plottable | 7229 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7238 | 1 | — | 0120-giac-3.js |
| beforeClose | 7240 | 4 | — | 0120-giac-3.js |
| selectBox | 7246 | 17 | — | 0120-giac-3.js |
| firstPart | 7265 | 1 | — | 0120-giac-3.js |
| referenceParts | 7279 | 1 | — | 0120-giac-3.js |
| referenceText | 7280 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7281 | 1 | — | 0120-giac-3.js |
| lineRefs | 7283 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7284 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7311 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7332 | 20 | — | 0120-giac-3.js |
| putAns | 7355 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7366 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7368 | 1 | — | 0120-giac-3.js |
| rowValue | 7399 | 8 | — | 0120-giac-3.js |
| insertText | 7410 | 1 | — | 0120-giac-3.js |
| wrapValue | 7411 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7414 | 7 | — | 0120-giac-3.js |
| roundHowText | 7422 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7428 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7434 | 1 | — | 0120-giac-3.js |
| sureZeros | 7439 | 5 | — | 0120-giac-3.js |
| farFrom | 7445 | 8 | — | 0120-giac-3.js |
| halfUlp | 7454 | 1 | — | 0120-giac-3.js |
| keptValue | 7462 | 7 | — | 0120-giac-3.js |
| applyUnc | 7471 | 1 | — | 0120-giac-3.js |
| settlePM | 7476 | 1 | — | 0120-giac-3.js |
| settleUnc | 7481 | 22 | — | 0120-giac-3.js |
| pmRight | 7520 | 1 | — | 0120-giac-3.js |
| lossKind | 7521 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7536 | 1 | — | 0120-giac-3.js |
| lossFound | 7539 | 18 | — | 0120-giac-3.js |
| settleLoss | 7559 | 34 | — | 0120-giac-3.js |
| lossPreview | 7595 | 6 | — | 0120-giac-3.js |
| decParts | 7603 | 1 | — | 0120-giac-3.js |
| sigDigits | 7605 | 1 | — | 0120-giac-3.js |
| roundSig | 7607 | 1 | — | 0120-giac-3.js |
| decAgree | 7609 | 1 | — | 0120-giac-3.js |
| curPrecision | 7611 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7615 | 1 | — | 0120-giac-3.js |
| ansBack | 7631 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7649 | 1 | — | 0120-giac-3.js |
| bigGet | 7655 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7658 | 1 | — | 0120-giac-3.js |
| bigTried | 7659 | 1 | — | 0120-giac-3.js |
| hpGet | 7660 | 1 | — | 0120-giac-3.js |
| selUnc | 7664 | 5 | — | 0120-giac-3.js |
| lineUsable | 7670 | 1 | — | 0120-giac-3.js |
| refApprox | 7672 | 6 | — | 0120-giac-3.js |
| refineRefs | 7682 | 36 | — | 0120-giac-3.js |
| askExact | 7724 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7732 | 10 | — | 0120-giac-3.js |
| knowSure | 7744 | 26 | — | 0120-giac-3.js |
| sureRefs | 7771 | 1 | — | 0120-giac-3.js |
| lineAgain | 7777 | 1 | — | 0120-giac-3.js |
| ungrouped | 7778 | 1 | — | 0120-giac-3.js |
| bigExact | 7779 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7820 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7832 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7838 | 4 | — | 0120-giac-3.js |
| insertResult | 7843 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7881 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7890 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7892 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7898 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7899 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7907 | 1 | — | 0120-giac-3.js |
| renderHistory | 7915 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7954 | 4 | — | 0120-giac-3.js |
| drawOlder | 7958 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7973 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7977 | 12 | — | 0120-giac-3.js |
| historyItem | 7990 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8053 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8079 | 16 | — | 0120-giac-3.js |
| oneItems | 8101 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8102 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8103 | 11 | — | 0120-giac-3.js |
| oneLines | 8114 | 14 | — | 0120-giac-3.js |
| edgeFade | 8130 | 6 | — | 0120-giac-3.js |
| fadeSel | 8140 | 1 | — | 0120-giac-3.js |
| fadesIn | 8141 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8154 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8163 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8189 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8240 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8241 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8249 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8283 | 93 | — | 0120-giac-3.js |
| functionOfX | 8379 | 8 | — | 0120-giac-3.js |
| outerParens | 8388 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8407 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8466 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8476 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8486 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8499 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8503 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8515 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8517 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8530 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8533 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8553 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8559 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8560 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8567 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8597 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8598 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8602 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8620 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8738 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8785 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8971 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9033 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9065 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9086 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10200 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10214 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10217 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10224 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10241 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10245 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10246 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10258 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10268 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10330 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10370 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10499 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10541 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10548 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10549 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10561 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10562 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10563 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10564 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10570 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10596 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10604 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10670 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10712 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10721 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10730 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10739 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10749 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10763 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10779 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10784 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10796 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10797 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10799 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10802 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10808 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10821 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10822 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10824 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10831 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10849 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10860 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10865 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10879 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10894 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10908 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10909 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10958 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10960 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11003 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11021 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11029 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11050 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11051 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11063 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11079 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11113 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11127 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11280 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11289 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11307 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11316 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11337 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11343 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11364 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11370 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11380 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11395 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11427 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11432 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11471 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11500 | 17 | — | 0150-a-line-of-the.js |
| panel | 11519 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11564 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11637 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11645 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11666 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11671 | 14 | — | 0160-examples.js |
| runStarter | 11685 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11695 | 1 | — | 0160-examples.js |
| useExample | 11837 | 5 | — | 0160-examples.js |
| openExamples | 11842 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11876 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11914 | 7 | — | 0170-catalogs.js |
| catName | 11958 | 1 | — | 0170-catalogs.js |
| openCatalog | 12077 | 73 | — | 0170-catalogs.js |
| catalogRow | 12150 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12184 | 11 | — | 0170-catalogs.js |
| useItem | 12195 | 5 | — | 0170-catalogs.js |
| unitText | 12237 | 5 | — | 0170-catalogs.js |
| loadSugData | 12242 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12249 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12277 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12293 | 15 | — | 0170-catalogs.js |
| unitsIn | 12310 | 14 | — | 0170-catalogs.js |
| unitNote | 12324 | 1 | — | 0170-catalogs.js |
| conversionChips | 12359 | 13 | — | 0170-catalogs.js |
| nameChips | 12374 | 40 | — | 0170-catalogs.js |
| unitCategory | 12415 | 4 | — | 0170-catalogs.js |
| showSuggest | 12419 | 11 | — | 0170-catalogs.js |
| applySuggest | 12431 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12452 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12494 | 62 | — | 0170-catalogs.js |
| argContext | 12561 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12579 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12615 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12643 | 1 | — | 0180-plot.js |
| topParts | 12645 | 12 | — | 0180-plot.js |
| topEquals | 12658 | 9 | — | 0180-plot.js |
| polarText | 12668 | 1 | — | 0180-plot.js |
| lineItems | 12670 | 28 | — | 0180-plot.js |
| equal2dKey | 12702 | 1 | — | 0180-plot.js |
| equal2dFor | 12703 | 9 | — | 0180-plot.js |
| plotItems | 12712 | 7 | — | 0180-plot.js |
| itemDefines | 12722 | 1 | — | 0180-plot.js |
| boxKind | 12737 | 1 | — | 0180-plot.js |
| tRange | 12739 | 1 | — | 0180-plot.js |
| sampleCurve | 12741 | 27 | — | 0180-plot.js |
| marchCells | 12770 | 48 | — | 0180-plot.js |
| gridAxis | 12818 | 1 | — | 0180-plot.js |
| computeImplicit | 12820 | 50 | — | 0180-plot.js |
| implicitWindow | 12871 | 8 | — | 0180-plot.js |
| shownExpr | 12882 | 1 | — | 0180-plot.js |
| setItems | 12883 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12923 | 1 | — | 0190-sliders.js |
| sliderLetters | 12925 | 10 | — | 0190-sliders.js |
| withSliders | 12936 | 8 | — | 0190-sliders.js |
| sliderOf | 12947 | 9 | — | 0190-sliders.js |
| sliderSet | 12956 | 5 | — | 0190-sliders.js |
| sliderValues | 12961 | 5 | — | 0190-sliders.js |
| sliderShown | 12966 | 1 | — | 0190-sliders.js |
| sliderBox | 12969 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13097 | 22 | — | 0190-sliders.js |
| sliderGif | 13121 | 39 | — | 0190-sliders.js |
| frameWithBand | 13161 | 12 | — | 0190-sliders.js |
| closedCurve | 13175 | 6 | — | 0190-sliders.js |
| selfCrossings | 13187 | 35 | — | 0190-sliders.js |
| crossesItself | 13222 | 38 | — | 0190-sliders.js |
| overlapShare | 13263 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13299 | 1 | — | 0190-sliders.js |
| curveValue | 13300 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13316 | 23 | — | 0190-sliders.js |
| computeCurves | 13339 | 12 | — | 0190-sliders.js |
| curvesBox | 13352 | 8 | — | 0190-sliders.js |
| drawCurves | 13360 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13380 | 10 | — | 0190-sliders.js |
| openPlot | 13390 | 207 | — | 0190-sliders.js |
| openPlotWith | 13605 | 30 | — | 0190-sliders.js |
| askEngine | 13640 | 4 | — | 0190-sliders.js |
| askNumber | 13649 | 4 | — | 0190-sliders.js |
| askText | 13655 | 1 | — | 0190-sliders.js |
| withoutC | 13659 | 8 | — | 0190-sliders.js |
| applyPending | 13668 | 45 | — | 0190-sliders.js |
| compute | 13713 | 98 | — | 0190-sliders.js |
| autoView | 13811 | 50 | — | 0190-sliders.js |
| ctlRoom | 13862 | 4 | — | 0190-sliders.js |
| withoutRoom | 13867 | 5 | — | 0190-sliders.js |
| gifRoom | 13873 | 5 | — | 0190-sliders.js |
| niceStep | 13878 | 6 | — | 0190-sliders.js |
| engineNum | 13886 | 3 | — | 0190-sliders.js |
| fmt | 13890 | 7 | — | 0190-sliders.js |
| gridValues | 13899 | 8 | — | 0190-sliders.js |
| viewOk | 13908 | 4 | — | 0190-sliders.js |
| draw | 13912 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14023 | 27 | — | 0190-sliders.js |
| shortValue | 14052 | 10 | — | 0190-sliders.js |
| zoom | 14062 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14093 | 134 | — | 0190-sliders.js |
| showPoint | 14227 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14253 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14301 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14302 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14307 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14323 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14327 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14328 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14343 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14372 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14382 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14403 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14466 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14488 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14498 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14524 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14540 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14561 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14575 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14594 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14614 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14627 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14656 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14661 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14684 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14704 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14727 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14733 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14740 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14759 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14790 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14802 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14815 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14817 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14822 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14828 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14829 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14839 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14850 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14878 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14946 | 62 | — | 0230-area.js |
| syncAreaBox | 15009 | 8 | — | 0230-area.js |
| setAreaOpen | 15019 | 11 | — | 0230-area.js |
| revToggled | 15032 | 11 | — | 0230-area.js |
| revFailed | 15051 | 6 | — | 0230-area.js |
| revLit | 15057 | 1 | — | 0230-area.js |
| revTo3d | 15058 | 25 | — | 0230-area.js |
| revHint | 15085 | 13 | — | 0230-area.js |
| revReady | 15100 | 7 | — | 0230-area.js |
| buildShapes | 15111 | 27 | — | 0230-area.js |
| buildShapes2d | 15138 | 1 | — | 0230-area.js |
| drawShape2d | 15141 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15153 | 23 | — | 0230-area.js |
| areaG | 15176 | 1 | — | 0230-area.js |
| areaTyped | 15180 | 1 | — | 0230-area.js |
| areaPairChanged | 15181 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15253 | 16 | — | 0230-area.js |
| findCrossings | 15273 | 35 | — | 0230-area.js |
| crossingsOver | 15311 | 12 | — | 0230-area.js |
| niceNumber | 15325 | 14 | — | 0230-area.js |
| short | 15339 | 1 | — | 0230-area.js |
| numberPart | 15341 | 4 | — | 0230-area.js |
| splitRoots | 15346 | 8 | — | 0230-area.js |
| computeArea | 15357 | 11 | — | 0230-area.js |
| areaNotDrawn | 15369 | 10 | — | 0230-area.js |
| areaKey | 15380 | 4 | — | 0230-area.js |
| showAreaMode | 15384 | 7 | — | 0230-area.js |
| setAreaMode | 15391 | 11 | — | 0230-area.js |
| revealArea | 15403 | 9 | — | 0230-area.js |
| computeAreaOnly | 15413 | 75 | — | 0230-area.js |
| seriesY | 15490 | 11 | — | 0230-area.js |
| drawArea | 15501 | 88 | — | 0230-area.js |
| fmtK | 15590 | 5 | — | 0230-area.js |
| revState | 15596 | 4 | — | 0230-area.js |
| revUndoable | 15600 | 12 | — | 0230-area.js |
| revRestore | 15612 | 7 | — | 0230-area.js |
| revOpen | 15620 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15639 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15640 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15642 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15647 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15659 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15662 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15677 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15711 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15718 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15726 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15747 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15757 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15761 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15816 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15818 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15956 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15983 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16066 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16212 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16244 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16257 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16273 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16274 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16276 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16288 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16301 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16308 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16312 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16323 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16529 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16546 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16711 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16729 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16732 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16756 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16776 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16783 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16808 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16821 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16887 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17000 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17035 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17048 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17078 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17100 | 1 | — | 0260-volume.js |
| shapeTo3d | 17102 | 7 | — | 0260-volume.js |
| buildVolume3d | 17109 | 143 | — | 0260-volume.js |
| volumeAuto | 17254 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17266 | 6 | — | 0260-volume.js |
| drawSphere | 17274 | 26 | — | 0260-volume.js |
| clearVolume | 17301 | 8 | — | 0260-volume.js |
| setVolumeShade | 17311 | 15 | — | 0260-volume.js |
| solidNow | 17334 | 7 | — | 0260-volume.js |
| showSolidValues | 17341 | 17 | — | 0260-volume.js |
| solidRefresh | 17359 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17364 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17371 | 30 | — | 0260-volume.js |
| volumeSetup | 17402 | 10 | — | 0260-volume.js |
| realRegion | 17422 | 10 | — | 0260-volume.js |
| findRealRegion | 17432 | 58 | — | 0260-volume.js |
| signChanges | 17491 | 9 | — | 0260-volume.js |
| polar | 17500 | 1 | — | 0260-volume.js |
| regionExpr | 17503 | 6 | — | 0260-volume.js |
| regionNumeric | 17511 | 10 | — | 0260-volume.js |
| regionDigits | 17522 | 1 | — | 0260-volume.js |
| regionExact | 17528 | 1 | — | 0260-volume.js |
| regionIntegral | 17531 | 9 | — | 0260-volume.js |
| aboutValue | 17541 | 1 | — | 0260-volume.js |
| computeVolume | 17544 | 32 | — | 0260-volume.js |
| encOffer | 17579 | 9 | — | 0260-volume.js |
| computeSurface | 17590 | 64 | — | 0260-volume.js |
| encD | 17677 | 1 | — | 0260-volume.js |
| encGrid | 17679 | 5 | — | 0260-volume.js |
| encParts | 17685 | 22 | — | 0260-volume.js |
| encEdge | 17709 | 14 | — | 0260-volume.js |
| nearSimples | 17724 | 12 | — | 0260-volume.js |
| nearSimple | 17736 | 1 | — | 0260-volume.js |
| shiftSq | 17738 | 1 | — | 0260-volume.js |
| encValues | 17740 | 1 | — | 0260-volume.js |
| encRound | 17742 | 39 | — | 0260-volume.js |
| encRect | 17783 | 33 | — | 0260-volume.js |
| encSum | 17818 | 28 | — | 0260-volume.js |
| encNumeric | 17848 | 6 | — | 0260-volume.js |
| encText | 17855 | 12 | — | 0260-volume.js |
| encExpr | 17869 | 13 | — | 0260-volume.js |
| encIntegral | 17884 | 20 | — | 0260-volume.js |
| encRegion | 17907 | 34 | — | 0260-volume.js |
| computeEnclosed | 17942 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18032 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18033 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18046 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18058 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18079 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18081 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18181 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18254 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18271 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18271 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18273 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18280 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18295 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18303 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18309 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18343 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18353 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18365 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18449 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18455 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18464 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18536 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18538 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18547 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18572 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18603 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18669 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18689 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18702 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18713 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18714 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18720 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18770 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18771 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18777 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18801 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18810 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18841 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18848 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18851 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18858 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18876 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18880 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18904 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18911 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18916 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18917 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19101 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19114 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19164 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19172 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19188 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19222 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19240 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19241 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19248 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19254 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19266 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19271 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19286 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19305 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19326 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19376 | 10 | — | 0290-3d-plot-1.js |
| labText | 19387 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19390 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19391 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19402 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19417 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19422 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19441 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19456 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19485 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19487 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19489 | 1 | — | 0290-3d-plot-1.js |
| digits | 19491 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19501 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19505 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19512 | 29 | — | 0290-3d-plot-1.js |
| digText | 19542 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19551 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19553 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19555 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19559 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19571 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19651 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19660 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19676 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19683 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19856 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19883 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19912 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19933 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19945 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19958 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19971 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20029 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20032 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20061 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20139 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20170 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20211 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20256 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20263 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20269 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20278 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20283 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20289 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20290 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20295 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20296 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20297 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20305 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20357 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20381 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20438 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20468 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20499 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20523 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20530 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20585 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20592 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20803 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20822 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20865 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20868 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20869 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20871 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20875 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20881 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20996 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21045 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21065 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21200 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21213 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21270 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21391 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21556 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21599 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21799 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21820 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21822 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21833 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21852 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21883 | 1 | — | 0310-3d-plot-3.js |
| pp | 21885 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21888 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21895 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21905 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21912 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21950 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21990 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21998 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22005 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22035 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22037 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22044 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22061 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22075 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22150 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22265 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22335 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22364 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22417 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22442 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22501 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22513 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22765 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22769 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23552 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23565 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23586 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23617 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23838 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23840 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23856 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23862 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23874 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23887 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23920 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23934 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23954 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23977 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24001 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24022 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24037 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24057 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24083 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24093 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24117 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24130 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24156 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24693 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24699 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24701 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24720 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24778 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24782 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24788 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24796 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24808 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25012 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25015 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25020 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25046 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25053 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25065 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25074 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25094 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25117 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25123 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25127 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25146 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25184 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25228 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25262 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25265 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25271 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25273 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25285 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25298 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25310 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25321 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25340 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25353 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25375 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25382 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25394 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25399 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25444 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25472 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25487 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25524 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25592 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25812 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25837 | 14 | — | 0380-user-definitions.js |
| noteNames | 25852 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25871 | 8 | — | 0380-user-definitions.js |
| noArgument | 25880 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25881 | 27 | — | 0380-user-definitions.js |
| renameDef | 25912 | 9 | — | 0380-user-definitions.js |
| defsNow | 25922 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25928 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25944 | 1 | — | 0380-user-definitions.js |
| openDefs | 25945 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26089 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26097 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26116 | 9 | — | 0390-exchange-rates.js |
| openRates | 26125 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26159 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26169 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26170 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26179 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26190 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26200 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26244 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26265 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26277 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26290 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26303 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26304 | 28 | — | 0400-history-search-selection.js |
| selKey | 26337 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26338 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26362 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26387 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26395 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26424 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26432 | 12 | — | 0400-history-search-selection.js |
| selMore | 26444 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26517 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26522 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26534 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26535 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26551 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26560 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26585 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26610 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26624 | 7 | — | 0410-memory-keys.js |
| showMemory | 26631 | 9 | — | 0410-memory-keys.js |
| memOp | 26646 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26663 | 3 | — | 0410-memory-keys.js |
| memAdd | 26666 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26725 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26730 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26747 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26757 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26763 | 5 | — | 0420-what-is-new.js |
| closeNews | 26770 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26771 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26822 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26849 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26860 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26862 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26891 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26901 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26906 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26915 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26965 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26967 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26983 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26992 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27001 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27019 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27041 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27059 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27068 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27085 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27088 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27094 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27103 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27113 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27124 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27148 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27169 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27170 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27184 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27190 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27196 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27211 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27315 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27322 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27350 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27356 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27365 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27372 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27379 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27381 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27387 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27392 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27397 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27398 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27399 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27408 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27413 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27424 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27431 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27455 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27458 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27475 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27506 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27513 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27516 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27519 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27523 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27534 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27553 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27772 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27790 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27792 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27800 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27803 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27812 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27819 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27826 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27854 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27855 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27859 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27871 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27885 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27947 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27980 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28068 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28081 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28114 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28178 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28180 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28218 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28249 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28271 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28330 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28340 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28350 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28448 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28522 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28571 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28645 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28685 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28691 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28749 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28758 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28778 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28786 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28832 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28847 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28851 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28857 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28863 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28909 | 1 | — | 0450-conversion.js |
| fuelFrom | 28910 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28913 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28932 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28934 | 5 | — | 0460-statistics-1.js |
| statNum | 28940 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28955 | 5 | — | 0460-statistics-1.js |
| statVal | 28964 | 4 | — | 0460-statistics-1.js |
| statPlain | 28976 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28987 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28999 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29011 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29024 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29031 | 4 | — | 0460-statistics-1.js |
| statMedian | 29041 | 1 | — | 0460-statistics-1.js |
| statSum | 29045 | 5 | — | 0460-statistics-1.js |
| statOne | 29051 | 17 | — | 0460-statistics-1.js |
| allSame | 29071 | 1 | — | 0460-statistics-1.js |
| statLine | 29074 | 17 | — | 0460-statistics-1.js |
| statR2 | 29093 | 10 | — | 0460-statistics-1.js |
| statModels | 29104 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29223 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29236 | 20 | — | 0460-statistics-1.js |
| slipKey | 29284 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29286 | 155 | — | 0460-statistics-1.js |
| importDecode | 29456 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29473 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29494 | 7 | — | 0460-statistics-1.js |
| importParse | 29502 | 33 | — | 0460-statistics-1.js |
| importFailText | 29535 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29546 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29561 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29636 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29660 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29666 | 2 | — | 0460-statistics-1.js |
| noteWord | 29670 | 1 | — | 0460-statistics-1.js |
| noteUses | 29672 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29686 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30360 | 9 | — | 0460-statistics-1.js |
| DISTS | 30370 | 7 | — | 0460-statistics-1.js |
| distCheck | 30379 | 7 | — | 0460-statistics-1.js |
| distPdf | 30387 | 14 | — | 0460-statistics-1.js |
| distMoments | 30422 | 7 | — | 0470-statistics-2.js |
| distRange | 30429 | 8 | — | 0470-statistics-2.js |
| distExpr | 30443 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30460 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30503 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30531 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30547 | 8 | — | 0470-statistics-2.js |
| tickNum | 30555 | 1 | — | 0470-statistics-2.js |
| binStep | 30559 | 10 | — | 0470-statistics-2.js |
| statPoly | 30570 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30591 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30593 | 1 | — | 0470-statistics-2.js |
| statsNow | 30599 | 1 | — | 0470-statistics-2.js |
| statsWith | 30606 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30618 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30641 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30655 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31393 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31780 | 1 | — | 0480-tools-1.js |
| toolMatches | 31781 | 6 | — | 0480-tools-1.js |
| toolTexts | 31792 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31805 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31814 | 4 | — | 0480-tools-1.js |
| toolMoment | 31823 | 1 | — | 0480-tools-1.js |
| toolCopy | 31824 | 1 | — | 0480-tools-1.js |
| toolKeep | 31825 | 1 | — | 0480-tools-1.js |
| toolMemo | 31827 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31828 | 1 | — | 0480-tools-1.js |
| itApi | 31829 | 8 | — | 0480-tools-1.js |
| loadCAD | 31838 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31844 | 4 | — | 0480-tools-1.js |
| cadApi | 31848 | 12 | — | 0480-tools-1.js |
| openCAD | 31860 | 4 | — | 0480-tools-1.js |
| pickCad | 31866 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31891 | 8 | — | 0480-tools-1.js |
| cadArrived | 31899 | 26 | — | 0480-tools-1.js |
| loadAR | 31926 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31929 | 4 | — | 0480-tools-1.js |
| arApi | 31935 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31942 | 3 | — | 0480-tools-1.js |
| loadTech | 31948 | 4 | — | 0480-tools-1.js |
| jsonOf | 31952 | 1 | — | 0480-tools-1.js |
| techApi | 31953 | 23 | — | 0480-tools-1.js |
| openTech | 31976 | 3 | — | 0480-tools-1.js |
| addToolLine | 31981 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31995 | 1 | — | 0480-tools-1.js |
| itKindOf | 32000 | 15 | — | 0480-tools-1.js |
| itWork | 32015 | 4 | — | 0480-tools-1.js |
| itPreview | 32020 | 8 | — | 0480-tools-1.js |
| itCommit | 32029 | 8 | — | 0480-tools-1.js |
| updateItBand | 32040 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32056 | 3 | — | 0480-tools-1.js |
| useTool | 32059 | 11 | — | 0480-tools-1.js |
| toolRow | 32070 | 5 | — | 0480-tools-1.js |
| openTools | 32075 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32141 | 2 | — | 0480-tools-1.js |
| PV | 32144 | 23 | — | 0480-tools-1.js |
| PHYS | 32169 | 144 | — | 0480-tools-1.js |
| sigDigits | 32314 | 8 | — | 0480-tools-1.js |
| sigRound | 32324 | 13 | — | 0480-tools-1.js |
| unitShow | 32338 | 1 | — | 0480-tools-1.js |
| supNum | 32339 | 1 | — | 0480-tools-1.js |
| unitDim | 32342 | 8 | — | 0480-tools-1.js |
| physValue | 32352 | 15 | — | 0480-tools-1.js |
| physParse | 32368 | 6 | — | 0480-tools-1.js |
| physSolve | 32375 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32416 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32611 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32612 | 1 | — | 0480-tools-1.js |
| prRng | 32615 | 5 | — | 0480-tools-1.js |
| prGcd | 32620 | 1 | — | 0480-tools-1.js |
| prQ | 32621 | 1 | — | 0480-tools-1.js |
| prQtext | 32622 | 1 | — | 0480-tools-1.js |
| prPoly | 32625 | 9 | — | 0480-tools-1.js |
| prMake | 32635 | 75 | — | 0480-tools-1.js |
| prSteps | 32711 | 1 | — | 0480-tools-1.js |
| prAsk | 32712 | 6 | — | 0480-tools-1.js |
| prAnswer | 32719 | 8 | — | 0480-tools-1.js |
| prParts | 32728 | 7 | — | 0480-tools-1.js |
| prJudge | 32736 | 23 | — | 0480-tools-1.js |
| prHint | 32760 | 11 | — | 0480-tools-1.js |
| prRedo | 32771 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32772 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32773 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32777 | 2 | — | 0480-tools-1.js |
| prIsIT | 32779 | 1 | — | 0480-tools-1.js |
| prSub | 32780 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32781 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32782 | 76 | — | 0480-tools-1.js |
| prAskIT | 32858 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32884 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32896 | 18 | — | 0480-tools-1.js |
| prHintIT | 32915 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32943 | 32 | — | 0480-tools-1.js |
| itGoName | 33091 | 6 | — | 0490-tools-2.js |
| itGo | 33097 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33102 | 23 | — | 0490-tools-2.js |
| openITIndex | 33125 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33139 | 13 | — | 0490-tools-2.js |
| prPrint | 33152 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33162 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33272 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33356 | 1 | — | 0490-tools-2.js |
| cardOf | 33365 | 1 | — | 0490-tools-2.js |
| levelName | 33366 | 1 | — | 0490-tools-2.js |
| openLearn | 33367 | 30 | — | 0490-tools-2.js |
| cardGraph | 33398 | 34 | — | 0490-tools-2.js |
| cardExample | 33436 | 18 | — | 0490-tools-2.js |
| cardSection | 33454 | 1 | — | 0490-tools-2.js |
| symLearned | 33471 | 1 | — | 0490-tools-2.js |
| symDictInto | 33472 | 26 | — | 0490-tools-2.js |
| symExample | 33502 | 7 | — | 0490-tools-2.js |
| symSlider | 33510 | 25 | — | 0490-tools-2.js |
| openSymCard | 33536 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33563 | 33 | — | 0490-tools-2.js |
| openCard | 33597 | 34 | — | 0490-tools-2.js |
| autoArgs | 33632 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33642 | 27 | — | 0490-tools-2.js |
| keyWhere | 33673 | 8 | — | 0490-tools-2.js |
| howShown | 33681 | 1 | — | 0490-tools-2.js |
| howGo | 33682 | 1 | — | 0490-tools-2.js |
| howRow | 33683 | 9 | — | 0490-tools-2.js |
| cardForLine | 33693 | 24 | — | 0490-tools-2.js |
| cardKeys | 33718 | 1 | — | 0490-tools-2.js |
| cardHow | 33723 | 7 | — | 0490-tools-2.js |
| lsE | 33731 | 1 | — | 0490-tools-2.js |
| lsS | 33732 | 1 | — | 0490-tools-2.js |
| ownText | 33734 | 1 | — | 0490-tools-2.js |
| lessonFill | 33745 | 10 | — | 0490-tools-2.js |
| prHow | 33757 | 1 | — | 0490-tools-2.js |
| unitSheet | 33760 | 10 | — | 0490-tools-2.js |
| newestLine | 33773 | 1 | — | 0490-tools-2.js |
| openToolId | 33774 | 1 | — | 0490-tools-2.js |
| open3dTry | 33775 | 7 | — | 0490-tools-2.js |
| needLine | 33782 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33783 | 36 | — | 0490-tools-2.js |
| openAppCard | 33819 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33838 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33843 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33851 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33863 | 8 | — | 0500-lists.js |
| openLists | 33871 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33881 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33948 | 2 | — | 0510-result-actions.js |
| copyActs | 33950 | 1 | — | 0510-result-actions.js |
| valueSheet | 33951 | 6 | — | 0510-result-actions.js |
| resultSheet | 33965 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33978 | 7 | — | 0510-result-actions.js |
| keepResult | 33992 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34165 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34370 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34407 | 11 | — | 0520-settings.js |
| fitBar | 34424 | 8 | — | 0520-settings.js |
| fitEntry | 34442 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34458 | 10 | — | 0520-settings.js |
| precisionSheet | 34469 | 14 | — | 0520-settings.js |
| cycle | 34483 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34509 | 5 | — | 0530-about.js |
| shareApp | 34515 | 6 | — | 0530-about.js |
| sendFeedback | 34523 | 9 | — | 0530-about.js |
| openAbout | 34532 | 51 | — | 0530-about.js |
| loadLicenses | 34584 | 10 | — | 0530-about.js |
| openLicenses | 34594 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34624 | 1 | — | 0540-pro.js |
| proPrompt | 34630 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34667 | 5 | — | 0540-pro.js |
| openTerms | 34675 | 1 | — | 0540-pro.js |
| cautionLine | 34681 | 4 | — | 0540-pro.js |
| joinSentences | 34686 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34691 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34703 | 1 | — | 0540-pro.js |
| PRO_LINE | 34705 | 24 | — | 0540-pro.js |
| PRO_INFO | 34730 | 32 | — | 0540-pro.js |
| proFeatures | 34766 | 7 | — | 0540-pro.js |
| proIco | 34796 | 6 | — | 0540-pro.js |
| freeFeatures | 34803 | 6 | — | 0540-pro.js |
| openPro | 34809 | 7 | — | 0540-pro.js |
| proStrip | 34820 | 18 | — | 0540-pro.js |
| fillPro | 34838 | 78 | — | 0540-pro.js |
| buyPro | 34916 | 4 | — | 0540-pro.js |
| restorePro | 34920 | 5 | — | 0540-pro.js |
| proChanged | 34926 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34942 | 30 | — | 0550-export.js |
| plainNumber | 34977 | 4 | — | 0550-export.js |
| clearHistImport | 34989 | 4 | histImport | 0550-export.js |
| importHistory | 34993 | 6 | histImport | 0550-export.js |
| csvContext | 35014 | 6 | — | 0550-export.js |
| readContext | 35020 | 13 | — | 0550-export.js |
| mapSnapshot | 35033 | 1 | — | 0550-export.js |
| fitFormOk | 35038 | 1 | — | 0550-export.js |
| histArith | 35039 | 1 | — | 0550-export.js |
| histValueOk | 35040 | 1 | — | 0550-export.js |
| saysExact | 35043 | 1 | — | 0550-export.js |
| keptValueOk | 35044 | 1 | — | 0550-export.js |
| histDec | 35052 | 1 | — | 0550-export.js |
| histKindCell | 35060 | 1 | — | 0550-export.js |
| histValueCell | 35067 | 1 | — | 0550-export.js |
| histSolFits | 35070 | 9 | — | 0550-export.js |
| histValueFits | 35082 | 21 | — | 0550-export.js |
| histToolFromFile | 35107 | 15 | — | 0550-export.js |
| exprForm | 35126 | 1 | — | 0550-export.js |
| histKeyExpr | 35127 | 1 | — | 0550-export.js |
| histFromComma | 35129 | 7 | — | 0550-export.js |
| histFromFile | 35140 | 6 | — | 0550-export.js |
| histExprFromFile | 35149 | 4 | — | 0550-export.js |
| histMinute | 35155 | 1 | — | 0550-export.js |
| histFileSame | 35168 | 23 | — | 0550-export.js |
| histAnswerKey | 35194 | 6 | — | 0550-export.js |
| histSameLine | 35203 | 2 | — | 0550-export.js |
| renumberRead | 35209 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35224 | 6 | — | 0550-export.js |
| parseHistoryFile | 35231 | 91 | — | 0550-export.js |
| histCsvKey | 35347 | 1 | — | 0550-export.js |
| readHistoryFile | 35356 | 85 | histPinned | 0550-export.js |
| historyFileText | 35445 | 1 | — | 0550-export.js |
| exportHistory | 35448 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35479 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35484 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35492 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35502 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35508 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35517 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35535 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35565 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35588 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35595 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35630 | 7 | — | 0570-back-pause.js |
| resetKeys | 35641 | 5 | — | 0570-back-pause.js |
| resetSheet | 35646 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35671 | 12 | — | 0570-back-pause.js |
| undoReady | 35685 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35689 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35691 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35694 | 7 | — | 0570-back-pause.js |
| resetAll | 35701 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35731 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35740 | 23 | — | 0570-back-pause.js |
| defsOf | 35763 | 1 | — | 0570-back-pause.js |
| namesGone | 35765 | 10 | — | 0570-back-pause.js |
| putBackLater | 35778 | 7 | — | 0570-back-pause.js |
| lostSheet | 35787 | 10 | — | 0570-back-pause.js |
| resetUndo | 35797 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35858 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35867 | 4 | — | 0570-back-pause.js |
| plainObj | 35871 | 1 | — | 0570-back-pause.js |
| keptInner | 35873 | 1 | — | 0570-back-pause.js |
| nameOk | 35875 | 1 | — | 0570-back-pause.js |
| textOk | 35876 | 1 | — | 0570-back-pause.js |
| defVarOk | 35877 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35878 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35881 | 2 | — | 0570-back-pause.js |
| backupValue | 35884 | 57 | — | 0570-back-pause.js |
| backupCheck | 35944 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35993 | 4 | — | 0570-back-pause.js |
| utf8Size | 36018 | 10 | — | 0570-back-pause.js |
| megabytes | 36028 | 1 | — | 0570-back-pause.js |
| groupedInt | 36029 | 1 | — | 0570-back-pause.js |
| backupOver | 36031 | 35 | — | 0570-back-pause.js |
| backupData | 36067 | 24 | — | 0570-back-pause.js |
| backupExport | 36091 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36128 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36142 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36160 | 13 | — | 0570-back-pause.js |
| backupArrived | 36174 | 7 | — | 0570-back-pause.js |
| backupSheet | 36182 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36212 | 1 | — | 0570-back-pause.js |
| defineEach | 36214 | 12 | — | 0570-back-pause.js |
| backupApply | 36226 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36277 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36278 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36311 | 3 | — | 0580-boot.js |
| activeSkin | 36314 | 1 | — | 0580-boot.js |
| skinFace | 36316 | 6 | — | 0580-boot.js |
| openSettingAt | 36323 | 8 | — | 0580-boot.js |
| openThemes | 36332 | 5 | — | 0580-boot.js |
| closeSkinTip | 36342 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36343 | 21 | skinTip | 0580-boot.js |
| tellBars | 36367 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36377 | 7 | — | 0580-boot.js |
| addKeyHint | 36385 | 4 | — | 0580-boot.js |
| syncKeyHints | 36389 | 6 | — | 0580-boot.js |
| fitKeyHints | 36397 | 13 | — | 0580-boot.js |
| applyTheme | 36411 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36442 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36466 | 20 | — | 0580-boot.js |
| chooseLanguage | 36489 | 5 | — | 0580-boot.js |
| langAutoLabel | 36495 | 5 | — | 0580-boot.js |
| langAutoNote | 36500 | 1 | — | 0580-boot.js |
| setLanguage | 36501 | 25 | — | 0580-boot.js |
| boot | 36550 | 28 | — | 0580-boot.js |
| startupMark | 36583 | 8 | — | 0580-boot.js |
| startEngine | 36591 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
