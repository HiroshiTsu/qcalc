# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,632、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22749 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30635 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29666 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24136 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5034 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22493 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25572 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27533 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13372 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34151 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16303 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24788 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21579 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32396 | 193 | tools | 0480-tools-1.js |
| openWhole | 8770 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18897 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31373 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20572 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19663 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16526 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21371 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29266 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11112 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32149 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17089 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25925 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16048 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4513 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15800 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14075 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11273 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1724 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2716 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27767 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10500 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1731 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2221 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2457 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26095 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7899 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2681 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26223 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29539 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1728 | 47 | 2 | keepLine, releaseKept |
| histSel | 1706 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1733 | 7 | 2 | liveCell, liveCellOff |
| page | 2015 | 7 | 2 | setPage, settingsChanged |
| sugData | 12193 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1708 | 5 | 2 | memAdd, memOp |
| backupTip | 36260 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1706 | 4 | 2 | closeNews, showNews |
| fromBand | 1734 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5003 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5003 | 3 | 2 | commit, commitWork |
| skinTip | 36325 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1706 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1733 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1804 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1732 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5003 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11650 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12193 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34972 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3290 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2265 | 6 | 1 | foldKeys |
| dualKeys | 2221 | 5 | 1 | applyDualKeys |
| histTouching | 1747 | 4 | 1 | histTouchEnd |
| rpnKeys | 2174 | 4 | 1 | buildKeypad |
| digitsSeen | 26971 | 4 | 1 | digitsMark |
| histReveal | 1737 | 3 | 1 | revealHistLine |
| pinch | 1864 | 3 | 1 | bindPinch |
| engineName | 34485 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1732 | 2 | 1 | showPreview |
| progEl | 2393 | 2 | 1 | progBand |
| previewTimer | 3290 | 2 | 1 | exprChanged |
| busyTimer | 5003 | 2 | 1 | commitWork |
| flashTimer | 5316 | 2 | 1 | flashRecorded |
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
| toDisplay | 989 | 1 | — | 0050-number-format.js |
| answerDisplay | 991 | 1 | — | 0050-number-format.js |
| withSigns | 992 | 9 | — | 0050-number-format.js |
| mathSource | 1018 | 13 | — | 0050-number-format.js |
| commaMath | 1032 | 17 | — | 0050-number-format.js |
| decSign | 1050 | 1 | — | 0050-number-format.js |
| digitSpaces | 1062 | 25 | — | 0050-number-format.js |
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
| matrixExpr | 6216 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6244 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6254 | 1 | — | 0110-giac-2.js |
| buildEquations | 6255 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6289 | 2 | — | 0110-giac-2.js |
| removeEquation | 6291 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6302 | 6 | — | 0110-giac-2.js |
| eqSide | 6309 | 5 | — | 0110-giac-2.js |
| solveExpr | 6314 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6328 | 4 | — | 0110-giac-2.js |
| closeForm | 6332 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6344 | 4 | — | 0110-giac-2.js |
| focusBox | 6351 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6360 | 11 | — | 0110-giac-2.js |
| formEnter | 6374 | 17 | — | 0110-giac-2.js |
| formChanged | 6391 | 68 | — | 0110-giac-2.js |
| revealResult | 6463 | 14 | — | 0110-giac-2.js |
| formInsert | 6478 | 17 | — | 0110-giac-2.js |
| formCalculate | 6495 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6528 | 8 | — | 0110-giac-2.js |
| formRestore | 6536 | 8 | — | 0110-giac-2.js |
| formRemember | 6545 | 19 | — | 0110-giac-2.js |
| keepDraft | 6567 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6572 | 5 | — | 0110-giac-2.js |
| formStep | 6578 | 14 | — | 0110-giac-2.js |
| formClear | 6592 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6603 | 23 | — | 0110-giac-2.js |
| matrixCells | 6627 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6637 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6650 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6667 | 11 | — | 0110-giac-2.js |
| pasteValue | 6680 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6688 | 10 | — | 0110-giac-2.js |
| pastedValues | 6699 | 12 | — | 0110-giac-2.js |
| pasteText | 6713 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6719 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6786 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6795 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6824 | 27 | — | 0110-giac-2.js |
| parseBlock | 6851 | 17 | — | 0110-giac-2.js |
| formPaste | 6868 | 42 | — | 0110-giac-2.js |
| splitTop | 6912 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6923 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6966 | 9 | — | 0110-giac-2.js |
| hasX | 6981 | 1 | — | 0110-giac-2.js |
| r6 | 6982 | 1 | — | 0110-giac-2.js |
| eqVars | 6983 | 4 | — | 0110-giac-2.js |
| formGraphable | 6987 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7007 | 12 | — | 0110-giac-2.js |
| around | 7019 | 1 | — | 0110-giac-2.js |
| pairText | 7020 | 1 | — | 0110-giac-2.js |
| formGraph | 7021 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7105 | 11 | — | 0120-giac-3.js |
| plotSystem | 7117 | 15 | — | 0120-giac-3.js |
| matrixRows | 7143 | 15 | — | 0120-giac-3.js |
| graphRoute | 7158 | 39 | — | 0120-giac-3.js |
| graphOf | 7197 | 23 | — | 0120-giac-3.js |
| graphLabel | 7221 | 2 | — | 0120-giac-3.js |
| plottable | 7228 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7237 | 1 | — | 0120-giac-3.js |
| beforeClose | 7239 | 4 | — | 0120-giac-3.js |
| selectBox | 7245 | 17 | — | 0120-giac-3.js |
| firstPart | 7264 | 1 | — | 0120-giac-3.js |
| referenceParts | 7278 | 1 | — | 0120-giac-3.js |
| referenceText | 7279 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7280 | 1 | — | 0120-giac-3.js |
| lineRefs | 7282 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7283 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7310 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7317 | 20 | — | 0120-giac-3.js |
| putAns | 7340 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7351 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7353 | 1 | — | 0120-giac-3.js |
| rowValue | 7384 | 8 | — | 0120-giac-3.js |
| insertText | 7395 | 1 | — | 0120-giac-3.js |
| wrapValue | 7396 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7399 | 7 | — | 0120-giac-3.js |
| roundHowText | 7407 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7413 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7419 | 1 | — | 0120-giac-3.js |
| sureZeros | 7424 | 5 | — | 0120-giac-3.js |
| farFrom | 7430 | 8 | — | 0120-giac-3.js |
| halfUlp | 7439 | 1 | — | 0120-giac-3.js |
| keptValue | 7447 | 7 | — | 0120-giac-3.js |
| applyUnc | 7456 | 1 | — | 0120-giac-3.js |
| settlePM | 7461 | 1 | — | 0120-giac-3.js |
| settleUnc | 7466 | 22 | — | 0120-giac-3.js |
| pmRight | 7505 | 1 | — | 0120-giac-3.js |
| lossKind | 7506 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7521 | 1 | — | 0120-giac-3.js |
| lossFound | 7524 | 18 | — | 0120-giac-3.js |
| settleLoss | 7544 | 34 | — | 0120-giac-3.js |
| lossPreview | 7580 | 6 | — | 0120-giac-3.js |
| decParts | 7588 | 1 | — | 0120-giac-3.js |
| sigDigits | 7590 | 1 | — | 0120-giac-3.js |
| roundSig | 7592 | 1 | — | 0120-giac-3.js |
| decAgree | 7594 | 1 | — | 0120-giac-3.js |
| curPrecision | 7596 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7600 | 1 | — | 0120-giac-3.js |
| ansBack | 7616 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7634 | 1 | — | 0120-giac-3.js |
| bigGet | 7640 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7643 | 1 | — | 0120-giac-3.js |
| bigTried | 7644 | 1 | — | 0120-giac-3.js |
| hpGet | 7645 | 1 | — | 0120-giac-3.js |
| selUnc | 7649 | 5 | — | 0120-giac-3.js |
| lineUsable | 7655 | 1 | — | 0120-giac-3.js |
| refApprox | 7657 | 6 | — | 0120-giac-3.js |
| refineRefs | 7667 | 36 | — | 0120-giac-3.js |
| askExact | 7709 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7717 | 10 | — | 0120-giac-3.js |
| knowSure | 7729 | 26 | — | 0120-giac-3.js |
| sureRefs | 7756 | 1 | — | 0120-giac-3.js |
| lineAgain | 7762 | 1 | — | 0120-giac-3.js |
| ungrouped | 7763 | 1 | — | 0120-giac-3.js |
| bigExact | 7764 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7805 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7817 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7823 | 4 | — | 0120-giac-3.js |
| insertResult | 7828 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7866 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7875 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7877 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7883 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7884 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7892 | 1 | — | 0120-giac-3.js |
| renderHistory | 7900 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7939 | 4 | — | 0120-giac-3.js |
| drawOlder | 7943 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7958 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7962 | 12 | — | 0120-giac-3.js |
| historyItem | 7975 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8038 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8064 | 16 | — | 0120-giac-3.js |
| oneItems | 8086 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8087 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8088 | 11 | — | 0120-giac-3.js |
| oneLines | 8099 | 14 | — | 0120-giac-3.js |
| edgeFade | 8115 | 6 | — | 0120-giac-3.js |
| fadeSel | 8125 | 1 | — | 0120-giac-3.js |
| fadesIn | 8126 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8139 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8148 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8174 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8225 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8226 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8234 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8268 | 93 | — | 0120-giac-3.js |
| functionOfX | 8364 | 8 | — | 0120-giac-3.js |
| outerParens | 8373 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8392 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8451 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8461 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8471 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8484 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8488 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8500 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8502 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8515 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8518 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8538 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8544 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8545 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8552 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8582 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8583 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8587 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8605 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8723 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8770 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8956 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9018 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9050 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9071 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10185 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10199 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10202 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10209 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10226 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10230 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10231 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10243 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10253 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10315 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10355 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10484 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10526 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10533 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10534 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10546 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10547 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10548 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10549 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10555 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10581 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10589 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10655 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10697 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10706 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10715 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10724 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10734 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10748 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10764 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10769 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10781 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10782 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10784 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10787 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10793 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10806 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10807 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10809 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10816 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10834 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10845 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10850 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10864 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10879 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10893 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10894 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10943 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10945 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10988 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11006 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11014 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11035 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11036 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11048 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11064 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11098 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11112 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11265 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11274 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11292 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11301 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11322 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11328 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11349 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11355 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11365 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11380 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11412 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11417 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11456 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11485 | 17 | — | 0150-a-line-of-the.js |
| panel | 11504 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11549 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11622 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11630 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11651 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11656 | 14 | — | 0160-examples.js |
| runStarter | 11670 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11680 | 1 | — | 0160-examples.js |
| useExample | 11822 | 5 | — | 0160-examples.js |
| openExamples | 11827 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11861 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11896 | 7 | — | 0170-catalogs.js |
| catName | 11940 | 1 | — | 0170-catalogs.js |
| openCatalog | 12059 | 73 | — | 0170-catalogs.js |
| catalogRow | 12132 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12166 | 11 | — | 0170-catalogs.js |
| useItem | 12177 | 5 | — | 0170-catalogs.js |
| unitText | 12219 | 5 | — | 0170-catalogs.js |
| loadSugData | 12224 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12231 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12259 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12275 | 15 | — | 0170-catalogs.js |
| unitsIn | 12292 | 14 | — | 0170-catalogs.js |
| unitNote | 12306 | 1 | — | 0170-catalogs.js |
| conversionChips | 12341 | 13 | — | 0170-catalogs.js |
| nameChips | 12356 | 40 | — | 0170-catalogs.js |
| unitCategory | 12397 | 4 | — | 0170-catalogs.js |
| showSuggest | 12401 | 11 | — | 0170-catalogs.js |
| applySuggest | 12413 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12434 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12476 | 62 | — | 0170-catalogs.js |
| argContext | 12543 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12561 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12597 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12625 | 1 | — | 0180-plot.js |
| topParts | 12627 | 12 | — | 0180-plot.js |
| topEquals | 12640 | 9 | — | 0180-plot.js |
| polarText | 12650 | 1 | — | 0180-plot.js |
| lineItems | 12652 | 28 | — | 0180-plot.js |
| equal2dKey | 12684 | 1 | — | 0180-plot.js |
| equal2dFor | 12685 | 9 | — | 0180-plot.js |
| plotItems | 12694 | 7 | — | 0180-plot.js |
| itemDefines | 12704 | 1 | — | 0180-plot.js |
| boxKind | 12719 | 1 | — | 0180-plot.js |
| tRange | 12721 | 1 | — | 0180-plot.js |
| sampleCurve | 12723 | 27 | — | 0180-plot.js |
| marchCells | 12752 | 48 | — | 0180-plot.js |
| gridAxis | 12800 | 1 | — | 0180-plot.js |
| computeImplicit | 12802 | 50 | — | 0180-plot.js |
| implicitWindow | 12853 | 8 | — | 0180-plot.js |
| shownExpr | 12864 | 1 | — | 0180-plot.js |
| setItems | 12865 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12905 | 1 | — | 0190-sliders.js |
| sliderLetters | 12907 | 10 | — | 0190-sliders.js |
| withSliders | 12918 | 8 | — | 0190-sliders.js |
| sliderOf | 12929 | 9 | — | 0190-sliders.js |
| sliderSet | 12938 | 5 | — | 0190-sliders.js |
| sliderValues | 12943 | 5 | — | 0190-sliders.js |
| sliderShown | 12948 | 1 | — | 0190-sliders.js |
| sliderBox | 12951 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13079 | 22 | — | 0190-sliders.js |
| sliderGif | 13103 | 39 | — | 0190-sliders.js |
| frameWithBand | 13143 | 12 | — | 0190-sliders.js |
| closedCurve | 13157 | 6 | — | 0190-sliders.js |
| selfCrossings | 13169 | 35 | — | 0190-sliders.js |
| crossesItself | 13204 | 38 | — | 0190-sliders.js |
| overlapShare | 13245 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13281 | 1 | — | 0190-sliders.js |
| curveValue | 13282 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13298 | 23 | — | 0190-sliders.js |
| computeCurves | 13321 | 12 | — | 0190-sliders.js |
| curvesBox | 13334 | 8 | — | 0190-sliders.js |
| drawCurves | 13342 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13362 | 10 | — | 0190-sliders.js |
| openPlot | 13372 | 207 | — | 0190-sliders.js |
| openPlotWith | 13587 | 30 | — | 0190-sliders.js |
| askEngine | 13622 | 4 | — | 0190-sliders.js |
| askNumber | 13631 | 4 | — | 0190-sliders.js |
| askText | 13637 | 1 | — | 0190-sliders.js |
| withoutC | 13641 | 8 | — | 0190-sliders.js |
| applyPending | 13650 | 45 | — | 0190-sliders.js |
| compute | 13695 | 98 | — | 0190-sliders.js |
| autoView | 13793 | 50 | — | 0190-sliders.js |
| ctlRoom | 13844 | 4 | — | 0190-sliders.js |
| withoutRoom | 13849 | 5 | — | 0190-sliders.js |
| gifRoom | 13855 | 5 | — | 0190-sliders.js |
| niceStep | 13860 | 6 | — | 0190-sliders.js |
| engineNum | 13868 | 3 | — | 0190-sliders.js |
| fmt | 13872 | 7 | — | 0190-sliders.js |
| gridValues | 13881 | 8 | — | 0190-sliders.js |
| viewOk | 13890 | 4 | — | 0190-sliders.js |
| draw | 13894 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14005 | 27 | — | 0190-sliders.js |
| shortValue | 14034 | 10 | — | 0190-sliders.js |
| zoom | 14044 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14075 | 134 | — | 0190-sliders.js |
| showPoint | 14209 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14235 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14283 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14284 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14289 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14305 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14309 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14310 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14325 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14354 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14364 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14385 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14444 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14448 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14459 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14470 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14480 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14506 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14522 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14543 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14557 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14576 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14596 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14609 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14638 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14643 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14664 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14666 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14686 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14709 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14715 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14722 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14741 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14772 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14784 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14797 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14799 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14804 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14810 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14811 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14813 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14814 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14821 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14832 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14860 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14928 | 62 | — | 0230-area.js |
| syncAreaBox | 14991 | 8 | — | 0230-area.js |
| setAreaOpen | 15001 | 11 | — | 0230-area.js |
| revToggled | 15014 | 11 | — | 0230-area.js |
| revFailed | 15033 | 6 | — | 0230-area.js |
| revLit | 15039 | 1 | — | 0230-area.js |
| revTo3d | 15040 | 25 | — | 0230-area.js |
| revHint | 15067 | 13 | — | 0230-area.js |
| revReady | 15082 | 7 | — | 0230-area.js |
| buildShapes | 15093 | 27 | — | 0230-area.js |
| buildShapes2d | 15120 | 1 | — | 0230-area.js |
| drawShape2d | 15123 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15135 | 23 | — | 0230-area.js |
| areaG | 15158 | 1 | — | 0230-area.js |
| areaTyped | 15162 | 1 | — | 0230-area.js |
| areaPairChanged | 15163 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15235 | 16 | — | 0230-area.js |
| findCrossings | 15255 | 35 | — | 0230-area.js |
| crossingsOver | 15293 | 12 | — | 0230-area.js |
| niceNumber | 15307 | 14 | — | 0230-area.js |
| short | 15321 | 1 | — | 0230-area.js |
| numberPart | 15323 | 4 | — | 0230-area.js |
| splitRoots | 15328 | 8 | — | 0230-area.js |
| computeArea | 15339 | 11 | — | 0230-area.js |
| areaNotDrawn | 15351 | 10 | — | 0230-area.js |
| areaKey | 15362 | 4 | — | 0230-area.js |
| showAreaMode | 15366 | 7 | — | 0230-area.js |
| setAreaMode | 15373 | 11 | — | 0230-area.js |
| revealArea | 15385 | 9 | — | 0230-area.js |
| computeAreaOnly | 15395 | 75 | — | 0230-area.js |
| seriesY | 15472 | 11 | — | 0230-area.js |
| drawArea | 15483 | 88 | — | 0230-area.js |
| fmtK | 15572 | 5 | — | 0230-area.js |
| revState | 15578 | 4 | — | 0230-area.js |
| revUndoable | 15582 | 12 | — | 0230-area.js |
| revRestore | 15594 | 7 | — | 0230-area.js |
| revOpen | 15602 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15621 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15622 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15624 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15629 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15644 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15659 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15693 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15700 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15708 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15729 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15739 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15743 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15798 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15800 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15938 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15965 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16048 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16192 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16224 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16237 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16253 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16254 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16256 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16268 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16281 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16288 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16292 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16303 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16509 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16526 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16691 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16709 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16712 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16736 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16756 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16763 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16788 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16801 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16867 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16980 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17015 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17028 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17058 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17080 | 1 | — | 0260-volume.js |
| shapeTo3d | 17082 | 7 | — | 0260-volume.js |
| buildVolume3d | 17089 | 143 | — | 0260-volume.js |
| volumeAuto | 17234 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17246 | 6 | — | 0260-volume.js |
| drawSphere | 17254 | 26 | — | 0260-volume.js |
| clearVolume | 17281 | 8 | — | 0260-volume.js |
| setVolumeShade | 17291 | 15 | — | 0260-volume.js |
| solidNow | 17314 | 7 | — | 0260-volume.js |
| showSolidValues | 17321 | 17 | — | 0260-volume.js |
| solidRefresh | 17339 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17344 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17351 | 30 | — | 0260-volume.js |
| volumeSetup | 17382 | 10 | — | 0260-volume.js |
| realRegion | 17402 | 10 | — | 0260-volume.js |
| findRealRegion | 17412 | 58 | — | 0260-volume.js |
| signChanges | 17471 | 9 | — | 0260-volume.js |
| polar | 17480 | 1 | — | 0260-volume.js |
| regionExpr | 17483 | 6 | — | 0260-volume.js |
| regionNumeric | 17491 | 10 | — | 0260-volume.js |
| regionDigits | 17502 | 1 | — | 0260-volume.js |
| regionExact | 17508 | 1 | — | 0260-volume.js |
| regionIntegral | 17511 | 9 | — | 0260-volume.js |
| aboutValue | 17521 | 1 | — | 0260-volume.js |
| computeVolume | 17524 | 32 | — | 0260-volume.js |
| encOffer | 17559 | 9 | — | 0260-volume.js |
| computeSurface | 17570 | 64 | — | 0260-volume.js |
| encD | 17657 | 1 | — | 0260-volume.js |
| encGrid | 17659 | 5 | — | 0260-volume.js |
| encParts | 17665 | 22 | — | 0260-volume.js |
| encEdge | 17689 | 14 | — | 0260-volume.js |
| nearSimples | 17704 | 12 | — | 0260-volume.js |
| nearSimple | 17716 | 1 | — | 0260-volume.js |
| shiftSq | 17718 | 1 | — | 0260-volume.js |
| encValues | 17720 | 1 | — | 0260-volume.js |
| encRound | 17722 | 39 | — | 0260-volume.js |
| encRect | 17763 | 33 | — | 0260-volume.js |
| encSum | 17798 | 28 | — | 0260-volume.js |
| encNumeric | 17828 | 6 | — | 0260-volume.js |
| encText | 17835 | 12 | — | 0260-volume.js |
| encExpr | 17849 | 13 | — | 0260-volume.js |
| encIntegral | 17864 | 20 | — | 0260-volume.js |
| encRegion | 17887 | 34 | — | 0260-volume.js |
| computeEnclosed | 17922 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18012 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18013 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18026 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18038 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18059 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18061 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18161 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18234 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18251 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18253 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18260 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18275 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18283 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18289 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18323 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18333 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18345 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18429 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18435 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18444 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18516 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18518 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18527 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18552 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18583 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18649 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18669 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18682 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18693 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18694 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18700 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18750 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18751 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18757 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18781 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18790 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18821 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18828 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18831 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18838 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18856 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18860 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18884 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18891 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18896 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18897 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19081 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19094 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19144 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19152 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19168 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19202 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19220 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19221 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19228 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19234 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19246 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19251 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19266 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19285 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19306 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19356 | 10 | — | 0290-3d-plot-1.js |
| labText | 19367 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19370 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19371 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19382 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19397 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19402 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19421 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19436 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19465 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19467 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19469 | 1 | — | 0290-3d-plot-1.js |
| digits | 19471 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19481 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19485 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19492 | 29 | — | 0290-3d-plot-1.js |
| digText | 19522 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19531 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19533 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19535 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19539 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19551 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19631 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19640 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19656 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19663 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19836 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19863 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19892 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19913 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19925 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19938 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19951 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20009 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20012 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20041 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20119 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20150 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20191 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20236 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20243 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20249 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20258 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20263 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20269 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20270 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20271 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20275 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20276 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20277 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20285 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20337 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20361 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20418 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20448 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20479 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20503 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20510 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20565 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20572 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20783 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20802 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20845 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20848 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20849 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20851 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20855 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20861 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20976 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21025 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21045 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21180 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21193 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21250 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21371 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21536 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21579 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21779 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21800 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21802 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21813 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21832 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21863 | 1 | — | 0310-3d-plot-3.js |
| pp | 21865 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21868 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21875 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21885 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21892 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21930 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21970 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21978 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21985 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22015 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22017 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22024 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22041 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22055 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22130 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22245 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22315 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22344 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22397 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22422 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22481 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22493 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22745 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22749 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23532 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23545 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23566 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23597 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23817 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23818 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23820 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23832 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23835 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23836 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23842 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23854 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23867 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23900 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23914 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23934 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23957 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23981 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24002 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24017 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24037 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24063 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24073 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24097 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24110 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24136 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24673 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24679 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24681 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24700 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24758 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24762 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24768 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24776 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24788 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24992 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24995 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24998 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24999 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25000 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25026 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25033 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25045 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25054 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25074 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25097 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25103 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25107 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25126 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25164 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25208 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25242 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25244 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25245 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25251 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25253 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25265 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25278 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25290 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25301 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25320 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25333 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25355 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25362 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25374 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25379 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25424 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25452 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25467 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25504 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25572 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25792 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25817 | 14 | — | 0380-user-definitions.js |
| noteNames | 25832 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25851 | 8 | — | 0380-user-definitions.js |
| noArgument | 25860 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25861 | 27 | — | 0380-user-definitions.js |
| renameDef | 25892 | 9 | — | 0380-user-definitions.js |
| defsNow | 25902 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25908 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25924 | 1 | — | 0380-user-definitions.js |
| openDefs | 25925 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26069 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26077 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26096 | 9 | — | 0390-exchange-rates.js |
| openRates | 26105 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26139 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26149 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26150 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26159 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26170 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26180 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26224 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26245 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26257 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26270 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26283 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26284 | 28 | — | 0400-history-search-selection.js |
| selKey | 26317 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26318 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26342 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26367 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26375 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26404 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26412 | 12 | — | 0400-history-search-selection.js |
| selMore | 26424 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26497 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26502 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26514 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26515 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26531 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26540 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26565 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26590 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26604 | 7 | — | 0410-memory-keys.js |
| showMemory | 26611 | 9 | — | 0410-memory-keys.js |
| memOp | 26626 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26643 | 3 | — | 0410-memory-keys.js |
| memAdd | 26646 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26705 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26710 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26727 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26737 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26743 | 5 | — | 0420-what-is-new.js |
| closeNews | 26750 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26751 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26802 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26825 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26829 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26840 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26842 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26871 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26881 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26886 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26895 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26945 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26947 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26963 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26972 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26981 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26999 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27021 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27039 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27048 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27065 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27068 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27074 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27083 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27093 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27104 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27128 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27149 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27150 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27164 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27170 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27176 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27191 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27295 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27302 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27330 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27336 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27345 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27352 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27359 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27361 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27367 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27372 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27377 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27378 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27379 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27388 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27393 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27404 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27411 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27435 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27438 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27455 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27486 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27493 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27496 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27499 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27503 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27514 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27533 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27752 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27770 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27772 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27780 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27783 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27792 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27799 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27806 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27834 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27835 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27839 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27851 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27865 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27927 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27960 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28048 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28061 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28094 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28158 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28160 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28198 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28229 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28251 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28310 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28320 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28330 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28428 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28502 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28551 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28625 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28665 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28671 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28729 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28738 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28759 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28766 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28812 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28827 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28831 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28837 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28843 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28889 | 1 | — | 0450-conversion.js |
| fuelFrom | 28890 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28893 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28912 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28914 | 5 | — | 0460-statistics-1.js |
| statNum | 28920 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28935 | 5 | — | 0460-statistics-1.js |
| statVal | 28944 | 4 | — | 0460-statistics-1.js |
| statPlain | 28956 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28967 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28979 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28991 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29004 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29011 | 4 | — | 0460-statistics-1.js |
| statMedian | 29021 | 1 | — | 0460-statistics-1.js |
| statSum | 29025 | 5 | — | 0460-statistics-1.js |
| statOne | 29031 | 17 | — | 0460-statistics-1.js |
| allSame | 29051 | 1 | — | 0460-statistics-1.js |
| statLine | 29054 | 17 | — | 0460-statistics-1.js |
| statR2 | 29073 | 10 | — | 0460-statistics-1.js |
| statModels | 29084 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29203 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29216 | 20 | — | 0460-statistics-1.js |
| slipKey | 29264 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29266 | 155 | — | 0460-statistics-1.js |
| importDecode | 29436 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29453 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29474 | 7 | — | 0460-statistics-1.js |
| importParse | 29482 | 33 | — | 0460-statistics-1.js |
| importFailText | 29515 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29526 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29541 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29616 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29640 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29646 | 2 | — | 0460-statistics-1.js |
| noteWord | 29650 | 1 | — | 0460-statistics-1.js |
| noteUses | 29652 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29666 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30340 | 9 | — | 0460-statistics-1.js |
| DISTS | 30350 | 7 | — | 0460-statistics-1.js |
| distCheck | 30359 | 7 | — | 0460-statistics-1.js |
| distPdf | 30367 | 14 | — | 0460-statistics-1.js |
| distMoments | 30402 | 7 | — | 0470-statistics-2.js |
| distRange | 30409 | 8 | — | 0470-statistics-2.js |
| distExpr | 30423 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30440 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30483 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30511 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30527 | 8 | — | 0470-statistics-2.js |
| tickNum | 30535 | 1 | — | 0470-statistics-2.js |
| binStep | 30539 | 10 | — | 0470-statistics-2.js |
| statPoly | 30550 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30571 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30573 | 1 | — | 0470-statistics-2.js |
| statsNow | 30579 | 1 | — | 0470-statistics-2.js |
| statsWith | 30586 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30598 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30621 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30635 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31373 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31760 | 1 | — | 0480-tools-1.js |
| toolMatches | 31761 | 6 | — | 0480-tools-1.js |
| toolTexts | 31772 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31785 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31794 | 4 | — | 0480-tools-1.js |
| toolMoment | 31803 | 1 | — | 0480-tools-1.js |
| toolCopy | 31804 | 1 | — | 0480-tools-1.js |
| toolKeep | 31805 | 1 | — | 0480-tools-1.js |
| toolMemo | 31807 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31808 | 1 | — | 0480-tools-1.js |
| itApi | 31809 | 8 | — | 0480-tools-1.js |
| loadCAD | 31818 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31824 | 4 | — | 0480-tools-1.js |
| cadApi | 31828 | 12 | — | 0480-tools-1.js |
| openCAD | 31840 | 4 | — | 0480-tools-1.js |
| pickCad | 31846 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31871 | 8 | — | 0480-tools-1.js |
| cadArrived | 31879 | 26 | — | 0480-tools-1.js |
| loadAR | 31906 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31909 | 4 | — | 0480-tools-1.js |
| arApi | 31915 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31922 | 3 | — | 0480-tools-1.js |
| loadTech | 31928 | 4 | — | 0480-tools-1.js |
| jsonOf | 31932 | 1 | — | 0480-tools-1.js |
| techApi | 31933 | 23 | — | 0480-tools-1.js |
| openTech | 31956 | 3 | — | 0480-tools-1.js |
| addToolLine | 31961 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31975 | 1 | — | 0480-tools-1.js |
| itKindOf | 31980 | 15 | — | 0480-tools-1.js |
| itWork | 31995 | 4 | — | 0480-tools-1.js |
| itPreview | 32000 | 8 | — | 0480-tools-1.js |
| itCommit | 32009 | 8 | — | 0480-tools-1.js |
| updateItBand | 32020 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32036 | 3 | — | 0480-tools-1.js |
| useTool | 32039 | 11 | — | 0480-tools-1.js |
| toolRow | 32050 | 5 | — | 0480-tools-1.js |
| openTools | 32055 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32121 | 2 | — | 0480-tools-1.js |
| PV | 32124 | 23 | — | 0480-tools-1.js |
| PHYS | 32149 | 144 | — | 0480-tools-1.js |
| sigDigits | 32294 | 8 | — | 0480-tools-1.js |
| sigRound | 32304 | 13 | — | 0480-tools-1.js |
| unitShow | 32318 | 1 | — | 0480-tools-1.js |
| supNum | 32319 | 1 | — | 0480-tools-1.js |
| unitDim | 32322 | 8 | — | 0480-tools-1.js |
| physValue | 32332 | 15 | — | 0480-tools-1.js |
| physParse | 32348 | 6 | — | 0480-tools-1.js |
| physSolve | 32355 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32396 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32597 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32598 | 1 | — | 0480-tools-1.js |
| prRng | 32601 | 5 | — | 0480-tools-1.js |
| prGcd | 32606 | 1 | — | 0480-tools-1.js |
| prQ | 32607 | 1 | — | 0480-tools-1.js |
| prQtext | 32608 | 1 | — | 0480-tools-1.js |
| prPoly | 32611 | 9 | — | 0480-tools-1.js |
| prMake | 32621 | 75 | — | 0480-tools-1.js |
| prSteps | 32697 | 1 | — | 0480-tools-1.js |
| prAsk | 32698 | 6 | — | 0480-tools-1.js |
| prAnswer | 32705 | 8 | — | 0480-tools-1.js |
| prParts | 32714 | 7 | — | 0480-tools-1.js |
| prJudge | 32722 | 23 | — | 0480-tools-1.js |
| prHint | 32746 | 11 | — | 0480-tools-1.js |
| prRedo | 32757 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32758 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32759 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32763 | 2 | — | 0480-tools-1.js |
| prIsIT | 32765 | 1 | — | 0480-tools-1.js |
| prSub | 32766 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32767 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32768 | 76 | — | 0480-tools-1.js |
| prAskIT | 32844 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32870 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32882 | 18 | — | 0480-tools-1.js |
| prHintIT | 32901 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32929 | 32 | — | 0480-tools-1.js |
| itGoName | 33077 | 6 | — | 0490-tools-2.js |
| itGo | 33083 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33088 | 23 | — | 0490-tools-2.js |
| openITIndex | 33111 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33125 | 13 | — | 0490-tools-2.js |
| prPrint | 33138 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33148 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33258 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33342 | 1 | — | 0490-tools-2.js |
| cardOf | 33351 | 1 | — | 0490-tools-2.js |
| levelName | 33352 | 1 | — | 0490-tools-2.js |
| openLearn | 33353 | 30 | — | 0490-tools-2.js |
| cardGraph | 33384 | 34 | — | 0490-tools-2.js |
| cardExample | 33422 | 18 | — | 0490-tools-2.js |
| cardSection | 33440 | 1 | — | 0490-tools-2.js |
| symLearned | 33457 | 1 | — | 0490-tools-2.js |
| symDictInto | 33458 | 26 | — | 0490-tools-2.js |
| symExample | 33488 | 7 | — | 0490-tools-2.js |
| symSlider | 33496 | 25 | — | 0490-tools-2.js |
| openSymCard | 33522 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33549 | 33 | — | 0490-tools-2.js |
| openCard | 33583 | 34 | — | 0490-tools-2.js |
| autoArgs | 33618 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33628 | 27 | — | 0490-tools-2.js |
| keyWhere | 33659 | 8 | — | 0490-tools-2.js |
| howShown | 33667 | 1 | — | 0490-tools-2.js |
| howGo | 33668 | 1 | — | 0490-tools-2.js |
| howRow | 33669 | 9 | — | 0490-tools-2.js |
| cardForLine | 33679 | 24 | — | 0490-tools-2.js |
| cardKeys | 33704 | 1 | — | 0490-tools-2.js |
| cardHow | 33709 | 7 | — | 0490-tools-2.js |
| lsE | 33717 | 1 | — | 0490-tools-2.js |
| lsS | 33718 | 1 | — | 0490-tools-2.js |
| ownText | 33720 | 1 | — | 0490-tools-2.js |
| lessonFill | 33731 | 10 | — | 0490-tools-2.js |
| prHow | 33743 | 1 | — | 0490-tools-2.js |
| unitSheet | 33746 | 10 | — | 0490-tools-2.js |
| newestLine | 33759 | 1 | — | 0490-tools-2.js |
| openToolId | 33760 | 1 | — | 0490-tools-2.js |
| open3dTry | 33761 | 7 | — | 0490-tools-2.js |
| needLine | 33768 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33769 | 36 | — | 0490-tools-2.js |
| openAppCard | 33805 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33824 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33829 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33837 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33849 | 8 | — | 0500-lists.js |
| openLists | 33857 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33867 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33934 | 2 | — | 0510-result-actions.js |
| copyActs | 33936 | 1 | — | 0510-result-actions.js |
| valueSheet | 33937 | 6 | — | 0510-result-actions.js |
| resultSheet | 33951 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33964 | 7 | — | 0510-result-actions.js |
| keepResult | 33978 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34151 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34356 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34393 | 11 | — | 0520-settings.js |
| fitBar | 34410 | 8 | — | 0520-settings.js |
| fitEntry | 34428 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34444 | 10 | — | 0520-settings.js |
| precisionSheet | 34455 | 14 | — | 0520-settings.js |
| cycle | 34469 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34495 | 5 | — | 0530-about.js |
| shareApp | 34501 | 6 | — | 0530-about.js |
| sendFeedback | 34509 | 9 | — | 0530-about.js |
| openAbout | 34518 | 51 | — | 0530-about.js |
| loadLicenses | 34570 | 10 | — | 0530-about.js |
| openLicenses | 34580 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34610 | 1 | — | 0540-pro.js |
| proPrompt | 34616 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34653 | 5 | — | 0540-pro.js |
| openTerms | 34661 | 1 | — | 0540-pro.js |
| cautionLine | 34667 | 4 | — | 0540-pro.js |
| joinSentences | 34672 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34677 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34689 | 1 | — | 0540-pro.js |
| PRO_LINE | 34691 | 24 | — | 0540-pro.js |
| PRO_INFO | 34716 | 32 | — | 0540-pro.js |
| proFeatures | 34752 | 7 | — | 0540-pro.js |
| proIco | 34782 | 6 | — | 0540-pro.js |
| freeFeatures | 34789 | 6 | — | 0540-pro.js |
| openPro | 34795 | 7 | — | 0540-pro.js |
| proStrip | 34806 | 18 | — | 0540-pro.js |
| fillPro | 34824 | 78 | — | 0540-pro.js |
| buyPro | 34902 | 4 | — | 0540-pro.js |
| restorePro | 34906 | 5 | — | 0540-pro.js |
| proChanged | 34912 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34928 | 30 | — | 0550-export.js |
| plainNumber | 34963 | 4 | — | 0550-export.js |
| clearHistImport | 34975 | 4 | histImport | 0550-export.js |
| importHistory | 34979 | 6 | histImport | 0550-export.js |
| csvContext | 35000 | 6 | — | 0550-export.js |
| readContext | 35006 | 13 | — | 0550-export.js |
| mapSnapshot | 35019 | 1 | — | 0550-export.js |
| fitFormOk | 35024 | 1 | — | 0550-export.js |
| histArith | 35025 | 1 | — | 0550-export.js |
| histValueOk | 35026 | 1 | — | 0550-export.js |
| saysExact | 35029 | 1 | — | 0550-export.js |
| keptValueOk | 35030 | 1 | — | 0550-export.js |
| histDec | 35038 | 1 | — | 0550-export.js |
| histKindCell | 35046 | 1 | — | 0550-export.js |
| histValueCell | 35053 | 1 | — | 0550-export.js |
| histSolFits | 35056 | 9 | — | 0550-export.js |
| histValueFits | 35068 | 21 | — | 0550-export.js |
| histToolFromFile | 35093 | 15 | — | 0550-export.js |
| withZeros | 35110 | 1 | — | 0550-export.js |
| histKeyExpr | 35111 | 1 | — | 0550-export.js |
| histFromComma | 35113 | 7 | — | 0550-export.js |
| histFromFile | 35124 | 6 | — | 0550-export.js |
| histExprFromFile | 35133 | 4 | — | 0550-export.js |
| histMinute | 35139 | 1 | — | 0550-export.js |
| histFileSame | 35152 | 23 | — | 0550-export.js |
| histAnswerKey | 35178 | 6 | — | 0550-export.js |
| histSameLine | 35187 | 2 | — | 0550-export.js |
| renumberRead | 35193 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35208 | 6 | — | 0550-export.js |
| parseHistoryFile | 35215 | 91 | — | 0550-export.js |
| histCsvKey | 35331 | 1 | — | 0550-export.js |
| readHistoryFile | 35340 | 85 | histPinned | 0550-export.js |
| historyFileText | 35429 | 1 | — | 0550-export.js |
| exportHistory | 35432 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35463 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35468 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35476 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35486 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35492 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35501 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35519 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35549 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35572 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35579 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35614 | 7 | — | 0570-back-pause.js |
| resetKeys | 35625 | 5 | — | 0570-back-pause.js |
| resetSheet | 35630 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35655 | 12 | — | 0570-back-pause.js |
| undoReady | 35669 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35673 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35675 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35678 | 7 | — | 0570-back-pause.js |
| resetAll | 35685 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35715 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35724 | 23 | — | 0570-back-pause.js |
| defsOf | 35747 | 1 | — | 0570-back-pause.js |
| namesGone | 35749 | 10 | — | 0570-back-pause.js |
| putBackLater | 35762 | 7 | — | 0570-back-pause.js |
| lostSheet | 35771 | 10 | — | 0570-back-pause.js |
| resetUndo | 35781 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35842 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35851 | 4 | — | 0570-back-pause.js |
| plainObj | 35855 | 1 | — | 0570-back-pause.js |
| keptInner | 35857 | 1 | — | 0570-back-pause.js |
| nameOk | 35859 | 1 | — | 0570-back-pause.js |
| textOk | 35860 | 1 | — | 0570-back-pause.js |
| defVarOk | 35861 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35862 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35865 | 2 | — | 0570-back-pause.js |
| backupValue | 35868 | 57 | — | 0570-back-pause.js |
| backupCheck | 35928 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35977 | 4 | — | 0570-back-pause.js |
| utf8Size | 36002 | 10 | — | 0570-back-pause.js |
| megabytes | 36012 | 1 | — | 0570-back-pause.js |
| groupedInt | 36013 | 1 | — | 0570-back-pause.js |
| backupOver | 36015 | 35 | — | 0570-back-pause.js |
| backupData | 36051 | 24 | — | 0570-back-pause.js |
| backupExport | 36075 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36112 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36126 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36144 | 13 | — | 0570-back-pause.js |
| backupArrived | 36158 | 7 | — | 0570-back-pause.js |
| backupSheet | 36166 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36196 | 1 | — | 0570-back-pause.js |
| defineEach | 36198 | 12 | — | 0570-back-pause.js |
| backupApply | 36210 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36261 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36262 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36295 | 3 | — | 0580-boot.js |
| activeSkin | 36298 | 1 | — | 0580-boot.js |
| skinFace | 36300 | 6 | — | 0580-boot.js |
| openSettingAt | 36307 | 8 | — | 0580-boot.js |
| openThemes | 36316 | 5 | — | 0580-boot.js |
| closeSkinTip | 36326 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36327 | 21 | skinTip | 0580-boot.js |
| tellBars | 36351 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36361 | 7 | — | 0580-boot.js |
| addKeyHint | 36369 | 4 | — | 0580-boot.js |
| syncKeyHints | 36373 | 6 | — | 0580-boot.js |
| fitKeyHints | 36381 | 13 | — | 0580-boot.js |
| applyTheme | 36395 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36426 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36450 | 20 | — | 0580-boot.js |
| chooseLanguage | 36473 | 5 | — | 0580-boot.js |
| langAutoLabel | 36479 | 5 | — | 0580-boot.js |
| langAutoNote | 36484 | 1 | — | 0580-boot.js |
| setLanguage | 36485 | 25 | — | 0580-boot.js |
| boot | 36534 | 28 | — | 0580-boot.js |
| startupMark | 36567 | 8 | — | 0580-boot.js |
| startEngine | 36575 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
