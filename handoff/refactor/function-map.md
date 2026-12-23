# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,647、ページの関数の一番上の関数 1,621、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22756 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30643 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29674 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24143 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5034 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22500 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25579 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27540 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13377 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34164 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16310 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24795 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21586 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32413 | 189 | tools | 0480-tools-1.js |
| openWhole | 8772 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18904 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31381 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20579 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19670 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16533 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21378 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29274 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11114 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32157 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16053 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17096 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25932 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4513 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15805 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14080 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11275 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1724 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2716 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27774 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10502 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1731 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2221 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2457 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26102 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7901 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2681 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26230 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29547 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1728 | 47 | 2 | keepLine, releaseKept |
| histSel | 1706 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1733 | 7 | 2 | liveCell, liveCellOff |
| page | 2015 | 7 | 2 | setPage, settingsChanged |
| sugData | 12198 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1708 | 5 | 2 | memAdd, memOp |
| backupTip | 36275 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1706 | 4 | 2 | closeNews, showNews |
| fromBand | 1734 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5003 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5003 | 3 | 2 | commit, commitWork |
| skinTip | 36340 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1706 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1733 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1804 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1732 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5003 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11652 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12198 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34985 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26978 | 4 | 1 | digitsMark |
| histReveal | 1737 | 3 | 1 | revealHistLine |
| pinch | 1864 | 3 | 1 | bindPinch |
| engineName | 34498 | 3 | 1 | startEngine |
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
| lossFound | 7525 | 18 | — | 0120-giac-3.js |
| settleLoss | 7545 | 35 | — | 0120-giac-3.js |
| lossPreview | 7582 | 6 | — | 0120-giac-3.js |
| decParts | 7590 | 1 | — | 0120-giac-3.js |
| sigDigits | 7592 | 1 | — | 0120-giac-3.js |
| roundSig | 7594 | 1 | — | 0120-giac-3.js |
| decAgree | 7596 | 1 | — | 0120-giac-3.js |
| curPrecision | 7598 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7602 | 1 | — | 0120-giac-3.js |
| ansBack | 7618 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7636 | 1 | — | 0120-giac-3.js |
| bigGet | 7642 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7645 | 1 | — | 0120-giac-3.js |
| bigTried | 7646 | 1 | — | 0120-giac-3.js |
| hpGet | 7647 | 1 | — | 0120-giac-3.js |
| selUnc | 7651 | 5 | — | 0120-giac-3.js |
| lineUsable | 7657 | 1 | — | 0120-giac-3.js |
| refApprox | 7659 | 6 | — | 0120-giac-3.js |
| refineRefs | 7669 | 36 | — | 0120-giac-3.js |
| askExact | 7711 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7719 | 10 | — | 0120-giac-3.js |
| knowSure | 7731 | 26 | — | 0120-giac-3.js |
| sureRefs | 7758 | 1 | — | 0120-giac-3.js |
| lineAgain | 7764 | 1 | — | 0120-giac-3.js |
| ungrouped | 7765 | 1 | — | 0120-giac-3.js |
| bigExact | 7766 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7807 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7819 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7825 | 4 | — | 0120-giac-3.js |
| insertResult | 7830 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7868 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7877 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7879 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7885 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7886 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7894 | 1 | — | 0120-giac-3.js |
| renderHistory | 7902 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7941 | 4 | — | 0120-giac-3.js |
| drawOlder | 7945 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7960 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7964 | 12 | — | 0120-giac-3.js |
| historyItem | 7977 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8040 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8066 | 16 | — | 0120-giac-3.js |
| oneItems | 8088 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8089 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8090 | 11 | — | 0120-giac-3.js |
| oneLines | 8101 | 14 | — | 0120-giac-3.js |
| edgeFade | 8117 | 6 | — | 0120-giac-3.js |
| fadeSel | 8127 | 1 | — | 0120-giac-3.js |
| fadesIn | 8128 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8141 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8150 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8176 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8227 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8228 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8236 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8270 | 93 | — | 0120-giac-3.js |
| functionOfX | 8366 | 8 | — | 0120-giac-3.js |
| outerParens | 8375 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8394 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8453 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8463 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8473 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8486 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8490 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8502 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8504 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8517 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8520 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8540 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8546 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8547 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8554 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8584 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8585 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8589 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8607 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8725 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8772 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8958 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9020 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9052 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9073 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10187 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10201 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10204 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10210 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10211 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10228 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10233 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10245 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10255 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10317 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10357 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10486 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10528 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10535 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10536 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10548 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10549 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10550 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10551 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10557 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10583 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10591 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10657 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10699 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10708 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10717 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10726 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10736 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10750 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10766 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10771 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10783 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10784 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10786 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10789 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10795 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10808 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10809 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10811 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10818 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10836 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10847 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10852 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10866 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10881 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10895 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10896 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10945 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10947 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10990 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11008 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11016 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11037 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11038 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11050 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11066 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11100 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11114 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11267 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11276 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11294 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11303 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11324 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11330 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11351 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11357 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11367 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11382 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11414 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11419 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11458 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11487 | 17 | — | 0150-a-line-of-the.js |
| panel | 11506 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11551 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11624 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11632 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11653 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11658 | 14 | — | 0160-examples.js |
| runStarter | 11672 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11682 | 1 | — | 0160-examples.js |
| useExample | 11824 | 5 | — | 0160-examples.js |
| openExamples | 11829 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11863 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11901 | 7 | — | 0170-catalogs.js |
| catName | 11945 | 1 | — | 0170-catalogs.js |
| openCatalog | 12064 | 73 | — | 0170-catalogs.js |
| catalogRow | 12137 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12171 | 11 | — | 0170-catalogs.js |
| useItem | 12182 | 5 | — | 0170-catalogs.js |
| unitText | 12224 | 5 | — | 0170-catalogs.js |
| loadSugData | 12229 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12236 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12264 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12280 | 15 | — | 0170-catalogs.js |
| unitsIn | 12297 | 14 | — | 0170-catalogs.js |
| unitNote | 12311 | 1 | — | 0170-catalogs.js |
| conversionChips | 12346 | 13 | — | 0170-catalogs.js |
| nameChips | 12361 | 40 | — | 0170-catalogs.js |
| unitCategory | 12402 | 4 | — | 0170-catalogs.js |
| showSuggest | 12406 | 11 | — | 0170-catalogs.js |
| applySuggest | 12418 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12439 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12481 | 62 | — | 0170-catalogs.js |
| argContext | 12548 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12566 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12602 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12630 | 1 | — | 0180-plot.js |
| topParts | 12632 | 12 | — | 0180-plot.js |
| topEquals | 12645 | 9 | — | 0180-plot.js |
| polarText | 12655 | 1 | — | 0180-plot.js |
| lineItems | 12657 | 28 | — | 0180-plot.js |
| equal2dKey | 12689 | 1 | — | 0180-plot.js |
| equal2dFor | 12690 | 9 | — | 0180-plot.js |
| plotItems | 12699 | 7 | — | 0180-plot.js |
| itemDefines | 12709 | 1 | — | 0180-plot.js |
| boxKind | 12724 | 1 | — | 0180-plot.js |
| tRange | 12726 | 1 | — | 0180-plot.js |
| sampleCurve | 12728 | 27 | — | 0180-plot.js |
| marchCells | 12757 | 48 | — | 0180-plot.js |
| gridAxis | 12805 | 1 | — | 0180-plot.js |
| computeImplicit | 12807 | 50 | — | 0180-plot.js |
| implicitWindow | 12858 | 8 | — | 0180-plot.js |
| shownExpr | 12869 | 1 | — | 0180-plot.js |
| setItems | 12870 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12910 | 1 | — | 0190-sliders.js |
| sliderLetters | 12912 | 10 | — | 0190-sliders.js |
| withSliders | 12923 | 8 | — | 0190-sliders.js |
| sliderOf | 12934 | 9 | — | 0190-sliders.js |
| sliderSet | 12943 | 5 | — | 0190-sliders.js |
| sliderValues | 12948 | 5 | — | 0190-sliders.js |
| sliderShown | 12953 | 1 | — | 0190-sliders.js |
| sliderBox | 12956 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13084 | 22 | — | 0190-sliders.js |
| sliderGif | 13108 | 39 | — | 0190-sliders.js |
| frameWithBand | 13148 | 12 | — | 0190-sliders.js |
| closedCurve | 13162 | 6 | — | 0190-sliders.js |
| selfCrossings | 13174 | 35 | — | 0190-sliders.js |
| crossesItself | 13209 | 38 | — | 0190-sliders.js |
| overlapShare | 13250 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13286 | 1 | — | 0190-sliders.js |
| curveValue | 13287 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13303 | 23 | — | 0190-sliders.js |
| computeCurves | 13326 | 12 | — | 0190-sliders.js |
| curvesBox | 13339 | 8 | — | 0190-sliders.js |
| drawCurves | 13347 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13367 | 10 | — | 0190-sliders.js |
| openPlot | 13377 | 207 | — | 0190-sliders.js |
| openPlotWith | 13592 | 30 | — | 0190-sliders.js |
| askEngine | 13627 | 4 | — | 0190-sliders.js |
| askNumber | 13636 | 4 | — | 0190-sliders.js |
| askText | 13642 | 1 | — | 0190-sliders.js |
| withoutC | 13646 | 8 | — | 0190-sliders.js |
| applyPending | 13655 | 45 | — | 0190-sliders.js |
| compute | 13700 | 98 | — | 0190-sliders.js |
| autoView | 13798 | 50 | — | 0190-sliders.js |
| ctlRoom | 13849 | 4 | — | 0190-sliders.js |
| withoutRoom | 13854 | 5 | — | 0190-sliders.js |
| gifRoom | 13860 | 5 | — | 0190-sliders.js |
| niceStep | 13865 | 6 | — | 0190-sliders.js |
| engineNum | 13873 | 3 | — | 0190-sliders.js |
| fmt | 13877 | 7 | — | 0190-sliders.js |
| gridValues | 13886 | 8 | — | 0190-sliders.js |
| viewOk | 13895 | 4 | — | 0190-sliders.js |
| draw | 13899 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14010 | 27 | — | 0190-sliders.js |
| shortValue | 14039 | 10 | — | 0190-sliders.js |
| zoom | 14049 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14080 | 134 | — | 0190-sliders.js |
| showPoint | 14214 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14240 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14289 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14294 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14310 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14314 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14315 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14330 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14359 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14369 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14390 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14453 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14464 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14475 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14485 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14511 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14527 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14548 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14562 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14581 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14601 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14614 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14643 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14648 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14669 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14671 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14691 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14714 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14720 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14727 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14746 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14777 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14789 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14802 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14804 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14809 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14815 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14816 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14818 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14819 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14826 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14837 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14865 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14933 | 62 | — | 0230-area.js |
| syncAreaBox | 14996 | 8 | — | 0230-area.js |
| setAreaOpen | 15006 | 11 | — | 0230-area.js |
| revToggled | 15019 | 11 | — | 0230-area.js |
| revFailed | 15038 | 6 | — | 0230-area.js |
| revLit | 15044 | 1 | — | 0230-area.js |
| revTo3d | 15045 | 25 | — | 0230-area.js |
| revHint | 15072 | 13 | — | 0230-area.js |
| revReady | 15087 | 7 | — | 0230-area.js |
| buildShapes | 15098 | 27 | — | 0230-area.js |
| buildShapes2d | 15125 | 1 | — | 0230-area.js |
| drawShape2d | 15128 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15140 | 23 | — | 0230-area.js |
| areaG | 15163 | 1 | — | 0230-area.js |
| areaTyped | 15167 | 1 | — | 0230-area.js |
| areaPairChanged | 15168 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15240 | 16 | — | 0230-area.js |
| findCrossings | 15260 | 35 | — | 0230-area.js |
| crossingsOver | 15298 | 12 | — | 0230-area.js |
| niceNumber | 15312 | 14 | — | 0230-area.js |
| short | 15326 | 1 | — | 0230-area.js |
| numberPart | 15328 | 4 | — | 0230-area.js |
| splitRoots | 15333 | 8 | — | 0230-area.js |
| computeArea | 15344 | 11 | — | 0230-area.js |
| areaNotDrawn | 15356 | 10 | — | 0230-area.js |
| areaKey | 15367 | 4 | — | 0230-area.js |
| showAreaMode | 15371 | 7 | — | 0230-area.js |
| setAreaMode | 15378 | 11 | — | 0230-area.js |
| revealArea | 15390 | 9 | — | 0230-area.js |
| computeAreaOnly | 15400 | 75 | — | 0230-area.js |
| seriesY | 15477 | 11 | — | 0230-area.js |
| drawArea | 15488 | 88 | — | 0230-area.js |
| fmtK | 15577 | 5 | — | 0230-area.js |
| revState | 15583 | 4 | — | 0230-area.js |
| revUndoable | 15587 | 12 | — | 0230-area.js |
| revRestore | 15599 | 7 | — | 0230-area.js |
| revOpen | 15607 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15626 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15629 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15634 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15649 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15664 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15698 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15705 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15713 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15734 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15744 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15748 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15803 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15805 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15943 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15970 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16053 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16199 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16231 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16244 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16260 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16261 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16263 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16275 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16288 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16295 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16299 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16310 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16516 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16533 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16698 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16716 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16719 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16743 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16763 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16770 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16795 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16808 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16874 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16987 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17022 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17035 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17065 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17087 | 1 | — | 0260-volume.js |
| shapeTo3d | 17089 | 7 | — | 0260-volume.js |
| buildVolume3d | 17096 | 143 | — | 0260-volume.js |
| volumeAuto | 17241 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17253 | 6 | — | 0260-volume.js |
| drawSphere | 17261 | 26 | — | 0260-volume.js |
| clearVolume | 17288 | 8 | — | 0260-volume.js |
| setVolumeShade | 17298 | 15 | — | 0260-volume.js |
| solidNow | 17321 | 7 | — | 0260-volume.js |
| showSolidValues | 17328 | 17 | — | 0260-volume.js |
| solidRefresh | 17346 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17351 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17358 | 30 | — | 0260-volume.js |
| volumeSetup | 17389 | 10 | — | 0260-volume.js |
| realRegion | 17409 | 10 | — | 0260-volume.js |
| findRealRegion | 17419 | 58 | — | 0260-volume.js |
| signChanges | 17478 | 9 | — | 0260-volume.js |
| polar | 17487 | 1 | — | 0260-volume.js |
| regionExpr | 17490 | 6 | — | 0260-volume.js |
| regionNumeric | 17498 | 10 | — | 0260-volume.js |
| regionDigits | 17509 | 1 | — | 0260-volume.js |
| regionExact | 17515 | 1 | — | 0260-volume.js |
| regionIntegral | 17518 | 9 | — | 0260-volume.js |
| aboutValue | 17528 | 1 | — | 0260-volume.js |
| computeVolume | 17531 | 32 | — | 0260-volume.js |
| encOffer | 17566 | 9 | — | 0260-volume.js |
| computeSurface | 17577 | 64 | — | 0260-volume.js |
| encD | 17664 | 1 | — | 0260-volume.js |
| encGrid | 17666 | 5 | — | 0260-volume.js |
| encParts | 17672 | 22 | — | 0260-volume.js |
| encEdge | 17696 | 14 | — | 0260-volume.js |
| nearSimples | 17711 | 12 | — | 0260-volume.js |
| nearSimple | 17723 | 1 | — | 0260-volume.js |
| shiftSq | 17725 | 1 | — | 0260-volume.js |
| encValues | 17727 | 1 | — | 0260-volume.js |
| encRound | 17729 | 39 | — | 0260-volume.js |
| encRect | 17770 | 33 | — | 0260-volume.js |
| encSum | 17805 | 28 | — | 0260-volume.js |
| encNumeric | 17835 | 6 | — | 0260-volume.js |
| encText | 17842 | 12 | — | 0260-volume.js |
| encExpr | 17856 | 13 | — | 0260-volume.js |
| encIntegral | 17871 | 20 | — | 0260-volume.js |
| encRegion | 17894 | 34 | — | 0260-volume.js |
| computeEnclosed | 17929 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18019 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18020 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18033 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18045 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18066 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18068 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18168 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18241 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18258 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18258 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18260 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18267 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18282 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18290 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18296 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18330 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18340 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18352 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18436 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18442 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18451 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18523 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18525 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18534 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18559 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18590 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18656 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18676 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18689 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18700 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18701 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18707 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18757 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18758 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18764 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18788 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18797 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18828 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18835 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18838 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18845 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18863 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18867 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18891 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18898 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18903 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18904 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19088 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19101 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19151 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19159 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19175 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19209 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19227 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19228 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19235 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19241 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19253 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19258 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19273 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19292 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19313 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19363 | 10 | — | 0290-3d-plot-1.js |
| labText | 19374 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19377 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19378 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19389 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19404 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19409 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19428 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19443 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19472 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19474 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19476 | 1 | — | 0290-3d-plot-1.js |
| digits | 19478 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19488 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19492 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19499 | 29 | — | 0290-3d-plot-1.js |
| digText | 19529 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19538 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19540 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19542 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19546 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19558 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19638 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19647 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19663 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19670 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19843 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19870 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19899 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19920 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19932 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19945 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19958 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20016 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20019 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20048 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20126 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20157 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20198 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20243 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20250 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20256 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20265 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20270 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20276 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20277 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20278 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20282 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20283 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20284 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20292 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20344 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20368 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20425 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20455 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20486 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20510 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20517 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20572 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20579 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20790 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20809 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20852 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20855 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20856 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20858 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20862 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20868 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20983 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21032 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21052 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21187 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21200 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21257 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21378 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21543 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21586 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21786 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21807 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21809 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21820 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21839 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21870 | 1 | — | 0310-3d-plot-3.js |
| pp | 21872 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21875 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21882 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21892 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21899 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21937 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21977 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21985 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21992 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22022 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22024 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22031 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22048 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22062 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22137 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22252 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22322 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22351 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22404 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22429 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22488 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22500 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22752 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22756 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23539 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23552 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23573 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23604 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23824 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23827 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23842 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23843 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23849 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23861 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23907 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23941 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23964 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23988 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24009 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24024 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24044 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24070 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24080 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24104 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24117 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24143 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24680 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24686 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24688 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24707 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24765 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24769 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24775 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24783 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24795 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24999 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25002 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25005 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25006 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25007 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25033 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25040 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25052 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25061 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25081 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25104 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25110 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25114 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25133 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25171 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25215 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25251 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25252 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25258 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25260 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25272 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25285 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25297 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25308 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25327 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25340 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25362 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25369 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25386 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25431 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25459 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25474 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25511 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25579 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25799 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25824 | 14 | — | 0380-user-definitions.js |
| noteNames | 25839 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25858 | 8 | — | 0380-user-definitions.js |
| noArgument | 25867 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25868 | 27 | — | 0380-user-definitions.js |
| renameDef | 25899 | 9 | — | 0380-user-definitions.js |
| defsNow | 25909 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25915 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25931 | 1 | — | 0380-user-definitions.js |
| openDefs | 25932 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26076 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26084 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26103 | 9 | — | 0390-exchange-rates.js |
| openRates | 26112 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26146 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26156 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26157 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26166 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26177 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26187 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26231 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26252 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26264 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26277 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26290 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26291 | 28 | — | 0400-history-search-selection.js |
| selKey | 26324 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26325 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26349 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26374 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26382 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26411 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26419 | 12 | — | 0400-history-search-selection.js |
| selMore | 26431 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26504 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26509 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26521 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26522 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26538 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26547 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26572 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26597 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26611 | 7 | — | 0410-memory-keys.js |
| showMemory | 26618 | 9 | — | 0410-memory-keys.js |
| memOp | 26633 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26650 | 3 | — | 0410-memory-keys.js |
| memAdd | 26653 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26712 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26717 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26734 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26744 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26750 | 5 | — | 0420-what-is-new.js |
| closeNews | 26757 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26758 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26809 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26832 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26833 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26836 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26849 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26878 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26888 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26893 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26902 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26952 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26954 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26970 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26979 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26988 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27006 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27028 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27046 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27055 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27072 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27075 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27081 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27090 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27100 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27111 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27135 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27156 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27157 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27171 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27177 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27183 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27198 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27302 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27309 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27337 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27343 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27352 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27359 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27366 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27368 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27374 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27379 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27384 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27385 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27386 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27395 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27400 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27411 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27418 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27442 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27445 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27462 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27493 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27500 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27503 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27506 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27510 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27521 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27540 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27759 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27777 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27779 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27787 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27790 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27799 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27806 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27813 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27841 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27842 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27846 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27858 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27872 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27934 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27967 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28055 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28068 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28101 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28165 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28167 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28205 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28236 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28258 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28317 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28327 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28337 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28435 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28509 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28558 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28632 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28672 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28678 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28736 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28745 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28767 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28772 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28773 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28819 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28834 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28838 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28844 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28850 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28896 | 1 | — | 0450-conversion.js |
| fuelFrom | 28897 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28900 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28919 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28921 | 5 | — | 0460-statistics-1.js |
| statNum | 28927 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28942 | 5 | — | 0460-statistics-1.js |
| statVal | 28951 | 4 | — | 0460-statistics-1.js |
| statPlain | 28963 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28974 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28986 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28998 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29011 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29018 | 4 | — | 0460-statistics-1.js |
| statMedian | 29028 | 1 | — | 0460-statistics-1.js |
| statSum | 29032 | 5 | — | 0460-statistics-1.js |
| statOne | 29038 | 17 | — | 0460-statistics-1.js |
| allSame | 29058 | 1 | — | 0460-statistics-1.js |
| statLine | 29061 | 17 | — | 0460-statistics-1.js |
| statR2 | 29080 | 10 | — | 0460-statistics-1.js |
| statModels | 29091 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29210 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29223 | 21 | — | 0460-statistics-1.js |
| slipKey | 29272 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29274 | 155 | — | 0460-statistics-1.js |
| importDecode | 29444 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29461 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29482 | 7 | — | 0460-statistics-1.js |
| importParse | 29490 | 33 | — | 0460-statistics-1.js |
| importFailText | 29523 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29534 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29549 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29624 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29648 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29654 | 2 | — | 0460-statistics-1.js |
| noteWord | 29658 | 1 | — | 0460-statistics-1.js |
| noteUses | 29660 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29674 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30348 | 9 | — | 0460-statistics-1.js |
| DISTS | 30358 | 7 | — | 0460-statistics-1.js |
| distCheck | 30367 | 7 | — | 0460-statistics-1.js |
| distPdf | 30375 | 14 | — | 0460-statistics-1.js |
| distMoments | 30410 | 7 | — | 0470-statistics-2.js |
| distRange | 30417 | 8 | — | 0470-statistics-2.js |
| distExpr | 30431 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30448 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30491 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30519 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30535 | 8 | — | 0470-statistics-2.js |
| tickNum | 30543 | 1 | — | 0470-statistics-2.js |
| binStep | 30547 | 10 | — | 0470-statistics-2.js |
| statPoly | 30558 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30579 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30581 | 1 | — | 0470-statistics-2.js |
| statsNow | 30587 | 1 | — | 0470-statistics-2.js |
| statsWith | 30594 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30606 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30629 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30643 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31381 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31768 | 1 | — | 0480-tools-1.js |
| toolMatches | 31769 | 6 | — | 0480-tools-1.js |
| toolTexts | 31780 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31793 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31802 | 4 | — | 0480-tools-1.js |
| toolMoment | 31811 | 1 | — | 0480-tools-1.js |
| toolCopy | 31812 | 1 | — | 0480-tools-1.js |
| toolKeep | 31813 | 1 | — | 0480-tools-1.js |
| toolMemo | 31815 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31816 | 1 | — | 0480-tools-1.js |
| itApi | 31817 | 8 | — | 0480-tools-1.js |
| loadCAD | 31826 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31832 | 4 | — | 0480-tools-1.js |
| cadApi | 31836 | 12 | — | 0480-tools-1.js |
| openCAD | 31848 | 4 | — | 0480-tools-1.js |
| pickCad | 31854 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31879 | 8 | — | 0480-tools-1.js |
| cadArrived | 31887 | 26 | — | 0480-tools-1.js |
| loadAR | 31914 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31917 | 4 | — | 0480-tools-1.js |
| arApi | 31923 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31930 | 3 | — | 0480-tools-1.js |
| loadTech | 31936 | 4 | — | 0480-tools-1.js |
| jsonOf | 31940 | 1 | — | 0480-tools-1.js |
| techApi | 31941 | 23 | — | 0480-tools-1.js |
| openTech | 31964 | 3 | — | 0480-tools-1.js |
| addToolLine | 31969 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31983 | 1 | — | 0480-tools-1.js |
| itKindOf | 31988 | 15 | — | 0480-tools-1.js |
| itWork | 32003 | 4 | — | 0480-tools-1.js |
| itPreview | 32008 | 8 | — | 0480-tools-1.js |
| itCommit | 32017 | 8 | — | 0480-tools-1.js |
| updateItBand | 32028 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32044 | 3 | — | 0480-tools-1.js |
| useTool | 32047 | 11 | — | 0480-tools-1.js |
| toolRow | 32058 | 5 | — | 0480-tools-1.js |
| openTools | 32063 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32129 | 2 | — | 0480-tools-1.js |
| PV | 32132 | 23 | — | 0480-tools-1.js |
| PHYS | 32157 | 144 | — | 0480-tools-1.js |
| sigDigits | 32302 | 8 | — | 0480-tools-1.js |
| sigRound | 32312 | 13 | — | 0480-tools-1.js |
| unitShow | 32326 | 1 | — | 0480-tools-1.js |
| supNum | 32327 | 1 | — | 0480-tools-1.js |
| unitDim | 32330 | 8 | — | 0480-tools-1.js |
| ownPut | 32340 | 7 | — | 0480-tools-1.js |
| physValue | 32349 | 15 | — | 0480-tools-1.js |
| physParse | 32365 | 6 | — | 0480-tools-1.js |
| physSolve | 32372 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32413 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32610 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32611 | 1 | — | 0480-tools-1.js |
| prRng | 32614 | 5 | — | 0480-tools-1.js |
| prGcd | 32619 | 1 | — | 0480-tools-1.js |
| prQ | 32620 | 1 | — | 0480-tools-1.js |
| prQtext | 32621 | 1 | — | 0480-tools-1.js |
| prPoly | 32624 | 9 | — | 0480-tools-1.js |
| prMake | 32634 | 75 | — | 0480-tools-1.js |
| prSteps | 32710 | 1 | — | 0480-tools-1.js |
| prAsk | 32711 | 6 | — | 0480-tools-1.js |
| prAnswer | 32718 | 8 | — | 0480-tools-1.js |
| prParts | 32727 | 7 | — | 0480-tools-1.js |
| prJudge | 32735 | 23 | — | 0480-tools-1.js |
| prHint | 32759 | 11 | — | 0480-tools-1.js |
| prRedo | 32770 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32771 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32772 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32776 | 2 | — | 0480-tools-1.js |
| prIsIT | 32778 | 1 | — | 0480-tools-1.js |
| prSub | 32779 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32780 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32781 | 76 | — | 0480-tools-1.js |
| prAskIT | 32857 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32883 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32895 | 18 | — | 0480-tools-1.js |
| prHintIT | 32914 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32942 | 32 | — | 0480-tools-1.js |
| itGoName | 33090 | 6 | — | 0490-tools-2.js |
| itGo | 33096 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33101 | 23 | — | 0490-tools-2.js |
| openITIndex | 33124 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33138 | 13 | — | 0490-tools-2.js |
| prPrint | 33151 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33161 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33271 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33355 | 1 | — | 0490-tools-2.js |
| cardOf | 33364 | 1 | — | 0490-tools-2.js |
| levelName | 33365 | 1 | — | 0490-tools-2.js |
| openLearn | 33366 | 30 | — | 0490-tools-2.js |
| cardGraph | 33397 | 34 | — | 0490-tools-2.js |
| cardExample | 33435 | 18 | — | 0490-tools-2.js |
| cardSection | 33453 | 1 | — | 0490-tools-2.js |
| symLearned | 33470 | 1 | — | 0490-tools-2.js |
| symDictInto | 33471 | 26 | — | 0490-tools-2.js |
| symExample | 33501 | 7 | — | 0490-tools-2.js |
| symSlider | 33509 | 25 | — | 0490-tools-2.js |
| openSymCard | 33535 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33562 | 33 | — | 0490-tools-2.js |
| openCard | 33596 | 34 | — | 0490-tools-2.js |
| autoArgs | 33631 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33641 | 27 | — | 0490-tools-2.js |
| keyWhere | 33672 | 8 | — | 0490-tools-2.js |
| howShown | 33680 | 1 | — | 0490-tools-2.js |
| howGo | 33681 | 1 | — | 0490-tools-2.js |
| howRow | 33682 | 9 | — | 0490-tools-2.js |
| cardForLine | 33692 | 24 | — | 0490-tools-2.js |
| cardKeys | 33717 | 1 | — | 0490-tools-2.js |
| cardHow | 33722 | 7 | — | 0490-tools-2.js |
| lsE | 33730 | 1 | — | 0490-tools-2.js |
| lsS | 33731 | 1 | — | 0490-tools-2.js |
| ownText | 33733 | 1 | — | 0490-tools-2.js |
| lessonFill | 33744 | 10 | — | 0490-tools-2.js |
| prHow | 33756 | 1 | — | 0490-tools-2.js |
| unitSheet | 33759 | 10 | — | 0490-tools-2.js |
| newestLine | 33772 | 1 | — | 0490-tools-2.js |
| openToolId | 33773 | 1 | — | 0490-tools-2.js |
| open3dTry | 33774 | 7 | — | 0490-tools-2.js |
| needLine | 33781 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33782 | 36 | — | 0490-tools-2.js |
| openAppCard | 33818 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33837 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33842 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33850 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33862 | 8 | — | 0500-lists.js |
| openLists | 33870 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33880 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33947 | 2 | — | 0510-result-actions.js |
| copyActs | 33949 | 1 | — | 0510-result-actions.js |
| valueSheet | 33950 | 6 | — | 0510-result-actions.js |
| resultSheet | 33964 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33977 | 7 | — | 0510-result-actions.js |
| keepResult | 33991 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34164 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34369 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34406 | 11 | — | 0520-settings.js |
| fitBar | 34423 | 8 | — | 0520-settings.js |
| fitEntry | 34441 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34457 | 10 | — | 0520-settings.js |
| precisionSheet | 34468 | 14 | — | 0520-settings.js |
| cycle | 34482 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34508 | 5 | — | 0530-about.js |
| shareApp | 34514 | 6 | — | 0530-about.js |
| sendFeedback | 34522 | 9 | — | 0530-about.js |
| openAbout | 34531 | 51 | — | 0530-about.js |
| loadLicenses | 34583 | 10 | — | 0530-about.js |
| openLicenses | 34593 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34623 | 1 | — | 0540-pro.js |
| proPrompt | 34629 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34666 | 5 | — | 0540-pro.js |
| openTerms | 34674 | 1 | — | 0540-pro.js |
| cautionLine | 34680 | 4 | — | 0540-pro.js |
| joinSentences | 34685 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34690 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34702 | 1 | — | 0540-pro.js |
| PRO_LINE | 34704 | 24 | — | 0540-pro.js |
| PRO_INFO | 34729 | 32 | — | 0540-pro.js |
| proFeatures | 34765 | 7 | — | 0540-pro.js |
| proIco | 34795 | 6 | — | 0540-pro.js |
| freeFeatures | 34802 | 6 | — | 0540-pro.js |
| openPro | 34808 | 7 | — | 0540-pro.js |
| proStrip | 34819 | 18 | — | 0540-pro.js |
| fillPro | 34837 | 78 | — | 0540-pro.js |
| buyPro | 34915 | 4 | — | 0540-pro.js |
| restorePro | 34919 | 5 | — | 0540-pro.js |
| proChanged | 34925 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34941 | 30 | — | 0550-export.js |
| plainNumber | 34976 | 4 | — | 0550-export.js |
| clearHistImport | 34988 | 4 | histImport | 0550-export.js |
| importHistory | 34992 | 6 | histImport | 0550-export.js |
| csvContext | 35013 | 6 | — | 0550-export.js |
| readContext | 35019 | 13 | — | 0550-export.js |
| mapSnapshot | 35032 | 1 | — | 0550-export.js |
| fitFormOk | 35037 | 1 | — | 0550-export.js |
| histArith | 35038 | 1 | — | 0550-export.js |
| histValueOk | 35039 | 1 | — | 0550-export.js |
| saysExact | 35042 | 1 | — | 0550-export.js |
| keptValueOk | 35043 | 1 | — | 0550-export.js |
| histDec | 35051 | 1 | — | 0550-export.js |
| histKindCell | 35059 | 1 | — | 0550-export.js |
| histValueCell | 35066 | 1 | — | 0550-export.js |
| histSolFits | 35069 | 9 | — | 0550-export.js |
| histValueFits | 35081 | 21 | — | 0550-export.js |
| histToolFromFile | 35106 | 15 | — | 0550-export.js |
| exprForm | 35125 | 1 | — | 0550-export.js |
| histKeyExpr | 35126 | 1 | — | 0550-export.js |
| histFromComma | 35128 | 7 | — | 0550-export.js |
| histFromFile | 35139 | 6 | — | 0550-export.js |
| histExprFromFile | 35148 | 4 | — | 0550-export.js |
| histMinute | 35154 | 1 | — | 0550-export.js |
| histFileSame | 35167 | 23 | — | 0550-export.js |
| histAnswerKey | 35193 | 6 | — | 0550-export.js |
| histSameLine | 35202 | 2 | — | 0550-export.js |
| renumberRead | 35208 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35223 | 6 | — | 0550-export.js |
| parseHistoryFile | 35230 | 91 | — | 0550-export.js |
| histCsvKey | 35346 | 1 | — | 0550-export.js |
| readHistoryFile | 35355 | 85 | histPinned | 0550-export.js |
| historyFileText | 35444 | 1 | — | 0550-export.js |
| exportHistory | 35447 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35478 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35483 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35491 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35501 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35507 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35534 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35564 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35587 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35594 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35629 | 7 | — | 0570-back-pause.js |
| resetKeys | 35640 | 5 | — | 0570-back-pause.js |
| resetSheet | 35645 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35670 | 12 | — | 0570-back-pause.js |
| undoReady | 35684 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35688 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35690 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35693 | 7 | — | 0570-back-pause.js |
| resetAll | 35700 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35730 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35739 | 23 | — | 0570-back-pause.js |
| defsOf | 35762 | 1 | — | 0570-back-pause.js |
| namesGone | 35764 | 10 | — | 0570-back-pause.js |
| putBackLater | 35777 | 7 | — | 0570-back-pause.js |
| lostSheet | 35786 | 10 | — | 0570-back-pause.js |
| resetUndo | 35796 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35857 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35866 | 4 | — | 0570-back-pause.js |
| plainObj | 35870 | 1 | — | 0570-back-pause.js |
| keptInner | 35872 | 1 | — | 0570-back-pause.js |
| nameOk | 35874 | 1 | — | 0570-back-pause.js |
| textOk | 35875 | 1 | — | 0570-back-pause.js |
| defVarOk | 35876 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35877 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35880 | 2 | — | 0570-back-pause.js |
| backupValue | 35883 | 57 | — | 0570-back-pause.js |
| backupCheck | 35943 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35992 | 4 | — | 0570-back-pause.js |
| utf8Size | 36017 | 10 | — | 0570-back-pause.js |
| megabytes | 36027 | 1 | — | 0570-back-pause.js |
| groupedInt | 36028 | 1 | — | 0570-back-pause.js |
| backupOver | 36030 | 35 | — | 0570-back-pause.js |
| backupData | 36066 | 24 | — | 0570-back-pause.js |
| backupExport | 36090 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36127 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36141 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36159 | 13 | — | 0570-back-pause.js |
| backupArrived | 36173 | 7 | — | 0570-back-pause.js |
| backupSheet | 36181 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36211 | 1 | — | 0570-back-pause.js |
| defineEach | 36213 | 12 | — | 0570-back-pause.js |
| backupApply | 36225 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36276 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36277 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36310 | 3 | — | 0580-boot.js |
| activeSkin | 36313 | 1 | — | 0580-boot.js |
| skinFace | 36315 | 6 | — | 0580-boot.js |
| openSettingAt | 36322 | 8 | — | 0580-boot.js |
| openThemes | 36331 | 5 | — | 0580-boot.js |
| closeSkinTip | 36341 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36342 | 21 | skinTip | 0580-boot.js |
| tellBars | 36366 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36376 | 7 | — | 0580-boot.js |
| addKeyHint | 36384 | 4 | — | 0580-boot.js |
| syncKeyHints | 36388 | 6 | — | 0580-boot.js |
| fitKeyHints | 36396 | 13 | — | 0580-boot.js |
| applyTheme | 36410 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36441 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36465 | 20 | — | 0580-boot.js |
| chooseLanguage | 36488 | 5 | — | 0580-boot.js |
| langAutoLabel | 36494 | 5 | — | 0580-boot.js |
| langAutoNote | 36499 | 1 | — | 0580-boot.js |
| setLanguage | 36500 | 25 | — | 0580-boot.js |
| boot | 36549 | 28 | — | 0580-boot.js |
| startupMark | 36582 | 8 | — | 0580-boot.js |
| startEngine | 36590 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
