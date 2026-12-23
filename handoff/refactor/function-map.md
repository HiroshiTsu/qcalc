# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,639、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22754 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30640 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29671 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24141 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5034 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22498 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25577 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27538 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13375 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34156 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16308 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24793 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21584 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32401 | 193 | tools | 0480-tools-1.js |
| openWhole | 8770 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18902 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31378 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20577 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19668 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16531 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21376 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29271 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11112 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32154 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16051 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17094 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25930 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4513 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15803 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14078 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11273 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1724 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2716 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27772 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10500 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1731 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2221 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2457 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26100 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7899 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2681 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26228 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29544 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1728 | 47 | 2 | keepLine, releaseKept |
| histSel | 1706 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1733 | 7 | 2 | liveCell, liveCellOff |
| page | 2015 | 7 | 2 | setPage, settingsChanged |
| sugData | 12196 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1708 | 5 | 2 | memAdd, memOp |
| backupTip | 36267 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1706 | 4 | 2 | closeNews, showNews |
| fromBand | 1734 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5003 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5003 | 3 | 2 | commit, commitWork |
| skinTip | 36332 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1706 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1733 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1804 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1732 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5003 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11650 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12196 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34977 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26976 | 4 | 1 | digitsMark |
| histReveal | 1737 | 3 | 1 | revealHistLine |
| pinch | 1864 | 3 | 1 | bindPinch |
| engineName | 34490 | 3 | 1 | startEngine |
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
| loadCatalog | 11861 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11899 | 7 | — | 0170-catalogs.js |
| catName | 11943 | 1 | — | 0170-catalogs.js |
| openCatalog | 12062 | 73 | — | 0170-catalogs.js |
| catalogRow | 12135 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12169 | 11 | — | 0170-catalogs.js |
| useItem | 12180 | 5 | — | 0170-catalogs.js |
| unitText | 12222 | 5 | — | 0170-catalogs.js |
| loadSugData | 12227 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12234 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12262 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12278 | 15 | — | 0170-catalogs.js |
| unitsIn | 12295 | 14 | — | 0170-catalogs.js |
| unitNote | 12309 | 1 | — | 0170-catalogs.js |
| conversionChips | 12344 | 13 | — | 0170-catalogs.js |
| nameChips | 12359 | 40 | — | 0170-catalogs.js |
| unitCategory | 12400 | 4 | — | 0170-catalogs.js |
| showSuggest | 12404 | 11 | — | 0170-catalogs.js |
| applySuggest | 12416 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12437 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12479 | 62 | — | 0170-catalogs.js |
| argContext | 12546 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12564 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12600 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12628 | 1 | — | 0180-plot.js |
| topParts | 12630 | 12 | — | 0180-plot.js |
| topEquals | 12643 | 9 | — | 0180-plot.js |
| polarText | 12653 | 1 | — | 0180-plot.js |
| lineItems | 12655 | 28 | — | 0180-plot.js |
| equal2dKey | 12687 | 1 | — | 0180-plot.js |
| equal2dFor | 12688 | 9 | — | 0180-plot.js |
| plotItems | 12697 | 7 | — | 0180-plot.js |
| itemDefines | 12707 | 1 | — | 0180-plot.js |
| boxKind | 12722 | 1 | — | 0180-plot.js |
| tRange | 12724 | 1 | — | 0180-plot.js |
| sampleCurve | 12726 | 27 | — | 0180-plot.js |
| marchCells | 12755 | 48 | — | 0180-plot.js |
| gridAxis | 12803 | 1 | — | 0180-plot.js |
| computeImplicit | 12805 | 50 | — | 0180-plot.js |
| implicitWindow | 12856 | 8 | — | 0180-plot.js |
| shownExpr | 12867 | 1 | — | 0180-plot.js |
| setItems | 12868 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12908 | 1 | — | 0190-sliders.js |
| sliderLetters | 12910 | 10 | — | 0190-sliders.js |
| withSliders | 12921 | 8 | — | 0190-sliders.js |
| sliderOf | 12932 | 9 | — | 0190-sliders.js |
| sliderSet | 12941 | 5 | — | 0190-sliders.js |
| sliderValues | 12946 | 5 | — | 0190-sliders.js |
| sliderShown | 12951 | 1 | — | 0190-sliders.js |
| sliderBox | 12954 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13082 | 22 | — | 0190-sliders.js |
| sliderGif | 13106 | 39 | — | 0190-sliders.js |
| frameWithBand | 13146 | 12 | — | 0190-sliders.js |
| closedCurve | 13160 | 6 | — | 0190-sliders.js |
| selfCrossings | 13172 | 35 | — | 0190-sliders.js |
| crossesItself | 13207 | 38 | — | 0190-sliders.js |
| overlapShare | 13248 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13284 | 1 | — | 0190-sliders.js |
| curveValue | 13285 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13301 | 23 | — | 0190-sliders.js |
| computeCurves | 13324 | 12 | — | 0190-sliders.js |
| curvesBox | 13337 | 8 | — | 0190-sliders.js |
| drawCurves | 13345 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13365 | 10 | — | 0190-sliders.js |
| openPlot | 13375 | 207 | — | 0190-sliders.js |
| openPlotWith | 13590 | 30 | — | 0190-sliders.js |
| askEngine | 13625 | 4 | — | 0190-sliders.js |
| askNumber | 13634 | 4 | — | 0190-sliders.js |
| askText | 13640 | 1 | — | 0190-sliders.js |
| withoutC | 13644 | 8 | — | 0190-sliders.js |
| applyPending | 13653 | 45 | — | 0190-sliders.js |
| compute | 13698 | 98 | — | 0190-sliders.js |
| autoView | 13796 | 50 | — | 0190-sliders.js |
| ctlRoom | 13847 | 4 | — | 0190-sliders.js |
| withoutRoom | 13852 | 5 | — | 0190-sliders.js |
| gifRoom | 13858 | 5 | — | 0190-sliders.js |
| niceStep | 13863 | 6 | — | 0190-sliders.js |
| engineNum | 13871 | 3 | — | 0190-sliders.js |
| fmt | 13875 | 7 | — | 0190-sliders.js |
| gridValues | 13884 | 8 | — | 0190-sliders.js |
| viewOk | 13893 | 4 | — | 0190-sliders.js |
| draw | 13897 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14008 | 27 | — | 0190-sliders.js |
| shortValue | 14037 | 10 | — | 0190-sliders.js |
| zoom | 14047 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14078 | 134 | — | 0190-sliders.js |
| showPoint | 14212 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14238 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14286 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14287 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14292 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14308 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14312 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14313 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14328 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14357 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14367 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14388 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14440 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14444 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14445 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14451 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14462 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14473 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14483 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14509 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14525 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14546 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14560 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14579 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14599 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14612 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14641 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14646 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14667 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14669 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14689 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14712 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14718 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14725 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14744 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14775 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14787 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14800 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14802 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14807 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14813 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14814 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14816 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14817 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14824 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14835 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14863 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14931 | 62 | — | 0230-area.js |
| syncAreaBox | 14994 | 8 | — | 0230-area.js |
| setAreaOpen | 15004 | 11 | — | 0230-area.js |
| revToggled | 15017 | 11 | — | 0230-area.js |
| revFailed | 15036 | 6 | — | 0230-area.js |
| revLit | 15042 | 1 | — | 0230-area.js |
| revTo3d | 15043 | 25 | — | 0230-area.js |
| revHint | 15070 | 13 | — | 0230-area.js |
| revReady | 15085 | 7 | — | 0230-area.js |
| buildShapes | 15096 | 27 | — | 0230-area.js |
| buildShapes2d | 15123 | 1 | — | 0230-area.js |
| drawShape2d | 15126 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15138 | 23 | — | 0230-area.js |
| areaG | 15161 | 1 | — | 0230-area.js |
| areaTyped | 15165 | 1 | — | 0230-area.js |
| areaPairChanged | 15166 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15238 | 16 | — | 0230-area.js |
| findCrossings | 15258 | 35 | — | 0230-area.js |
| crossingsOver | 15296 | 12 | — | 0230-area.js |
| niceNumber | 15310 | 14 | — | 0230-area.js |
| short | 15324 | 1 | — | 0230-area.js |
| numberPart | 15326 | 4 | — | 0230-area.js |
| splitRoots | 15331 | 8 | — | 0230-area.js |
| computeArea | 15342 | 11 | — | 0230-area.js |
| areaNotDrawn | 15354 | 10 | — | 0230-area.js |
| areaKey | 15365 | 4 | — | 0230-area.js |
| showAreaMode | 15369 | 7 | — | 0230-area.js |
| setAreaMode | 15376 | 11 | — | 0230-area.js |
| revealArea | 15388 | 9 | — | 0230-area.js |
| computeAreaOnly | 15398 | 75 | — | 0230-area.js |
| seriesY | 15475 | 11 | — | 0230-area.js |
| drawArea | 15486 | 88 | — | 0230-area.js |
| fmtK | 15575 | 5 | — | 0230-area.js |
| revState | 15581 | 4 | — | 0230-area.js |
| revUndoable | 15585 | 12 | — | 0230-area.js |
| revRestore | 15597 | 7 | — | 0230-area.js |
| revOpen | 15605 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15624 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15625 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15627 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15632 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15647 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15662 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15696 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15703 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15711 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15732 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15742 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15746 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15801 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15803 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15941 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15968 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16051 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16197 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16229 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16242 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16258 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16259 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16261 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16273 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16286 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16293 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16297 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16308 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16514 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16531 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16696 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16714 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16717 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16741 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16761 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16768 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16793 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16806 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16872 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16985 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17020 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17033 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17063 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17085 | 1 | — | 0260-volume.js |
| shapeTo3d | 17087 | 7 | — | 0260-volume.js |
| buildVolume3d | 17094 | 143 | — | 0260-volume.js |
| volumeAuto | 17239 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17251 | 6 | — | 0260-volume.js |
| drawSphere | 17259 | 26 | — | 0260-volume.js |
| clearVolume | 17286 | 8 | — | 0260-volume.js |
| setVolumeShade | 17296 | 15 | — | 0260-volume.js |
| solidNow | 17319 | 7 | — | 0260-volume.js |
| showSolidValues | 17326 | 17 | — | 0260-volume.js |
| solidRefresh | 17344 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17349 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17356 | 30 | — | 0260-volume.js |
| volumeSetup | 17387 | 10 | — | 0260-volume.js |
| realRegion | 17407 | 10 | — | 0260-volume.js |
| findRealRegion | 17417 | 58 | — | 0260-volume.js |
| signChanges | 17476 | 9 | — | 0260-volume.js |
| polar | 17485 | 1 | — | 0260-volume.js |
| regionExpr | 17488 | 6 | — | 0260-volume.js |
| regionNumeric | 17496 | 10 | — | 0260-volume.js |
| regionDigits | 17507 | 1 | — | 0260-volume.js |
| regionExact | 17513 | 1 | — | 0260-volume.js |
| regionIntegral | 17516 | 9 | — | 0260-volume.js |
| aboutValue | 17526 | 1 | — | 0260-volume.js |
| computeVolume | 17529 | 32 | — | 0260-volume.js |
| encOffer | 17564 | 9 | — | 0260-volume.js |
| computeSurface | 17575 | 64 | — | 0260-volume.js |
| encD | 17662 | 1 | — | 0260-volume.js |
| encGrid | 17664 | 5 | — | 0260-volume.js |
| encParts | 17670 | 22 | — | 0260-volume.js |
| encEdge | 17694 | 14 | — | 0260-volume.js |
| nearSimples | 17709 | 12 | — | 0260-volume.js |
| nearSimple | 17721 | 1 | — | 0260-volume.js |
| shiftSq | 17723 | 1 | — | 0260-volume.js |
| encValues | 17725 | 1 | — | 0260-volume.js |
| encRound | 17727 | 39 | — | 0260-volume.js |
| encRect | 17768 | 33 | — | 0260-volume.js |
| encSum | 17803 | 28 | — | 0260-volume.js |
| encNumeric | 17833 | 6 | — | 0260-volume.js |
| encText | 17840 | 12 | — | 0260-volume.js |
| encExpr | 17854 | 13 | — | 0260-volume.js |
| encIntegral | 17869 | 20 | — | 0260-volume.js |
| encRegion | 17892 | 34 | — | 0260-volume.js |
| computeEnclosed | 17927 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18017 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18018 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18031 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18043 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18066 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18166 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18239 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18256 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18256 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18258 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18265 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18280 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18288 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18294 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18328 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18338 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18350 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18434 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18440 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18449 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18521 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18523 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18532 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18557 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18588 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18654 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18674 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18687 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18698 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18699 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18705 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18755 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18756 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18762 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18786 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18795 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18826 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18833 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18836 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18843 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18861 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18865 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18889 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18896 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18901 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18902 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19086 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19099 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19149 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19157 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19173 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19207 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19225 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19226 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19233 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19239 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19251 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19256 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19271 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19290 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19311 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19361 | 10 | — | 0290-3d-plot-1.js |
| labText | 19372 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19375 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19376 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19387 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19402 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19407 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19426 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19441 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19470 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19472 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19474 | 1 | — | 0290-3d-plot-1.js |
| digits | 19476 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19486 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19490 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19497 | 29 | — | 0290-3d-plot-1.js |
| digText | 19527 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19536 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19538 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19540 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19544 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19556 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19636 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19645 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19661 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19668 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19841 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19868 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19897 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19918 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19930 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19943 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19956 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20014 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20017 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20046 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20124 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20155 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20196 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20241 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20248 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20254 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20263 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20268 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20274 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20275 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20276 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20280 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20281 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20282 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20290 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20342 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20366 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20423 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20453 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20484 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20508 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20515 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20570 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20577 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20788 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20807 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20850 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20853 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20854 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20856 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20860 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20866 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20981 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21030 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21050 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21185 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21198 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21255 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21376 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21541 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21584 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21784 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21805 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21807 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21818 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21837 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21868 | 1 | — | 0310-3d-plot-3.js |
| pp | 21870 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21873 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21880 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21890 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21897 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21935 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21975 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21983 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21990 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22020 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22022 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22029 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22046 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22060 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22135 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22250 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22320 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22349 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22402 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22427 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22486 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22498 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22750 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22754 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23537 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23550 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23571 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23602 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23825 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23835 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23841 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23847 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23859 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23905 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23919 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23939 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23962 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23986 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24007 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24022 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24042 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24068 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24078 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24102 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24115 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24141 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24678 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24684 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24686 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24705 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24763 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24767 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24773 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24781 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24793 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24997 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25000 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25003 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25004 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25005 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25031 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25038 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25050 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25059 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25079 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25102 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25108 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25112 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25131 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25169 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25213 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25247 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25250 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25256 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25258 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25270 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25283 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25295 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25306 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25325 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25338 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25360 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25367 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25379 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25384 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25429 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25457 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25472 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25509 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25577 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25797 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25822 | 14 | — | 0380-user-definitions.js |
| noteNames | 25837 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25856 | 8 | — | 0380-user-definitions.js |
| noArgument | 25865 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25866 | 27 | — | 0380-user-definitions.js |
| renameDef | 25897 | 9 | — | 0380-user-definitions.js |
| defsNow | 25907 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25913 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25929 | 1 | — | 0380-user-definitions.js |
| openDefs | 25930 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26074 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26082 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26101 | 9 | — | 0390-exchange-rates.js |
| openRates | 26110 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26144 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26154 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26155 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26164 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26175 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26185 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26229 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26250 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26262 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26275 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26288 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26289 | 28 | — | 0400-history-search-selection.js |
| selKey | 26322 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26323 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26347 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26372 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26380 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26409 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26417 | 12 | — | 0400-history-search-selection.js |
| selMore | 26429 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26502 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26507 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26519 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26520 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26536 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26545 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26570 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26595 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26609 | 7 | — | 0410-memory-keys.js |
| showMemory | 26616 | 9 | — | 0410-memory-keys.js |
| memOp | 26631 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26648 | 3 | — | 0410-memory-keys.js |
| memAdd | 26651 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26710 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26715 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26732 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26742 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26748 | 5 | — | 0420-what-is-new.js |
| closeNews | 26755 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26756 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26807 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26830 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26831 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26834 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26847 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26876 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26886 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26891 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26900 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26950 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26952 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26968 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26977 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26986 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27004 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27026 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27044 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27053 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27070 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27073 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27079 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27088 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27098 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27109 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27133 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27154 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27155 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27169 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27175 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27181 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27196 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27300 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27307 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27335 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27341 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27350 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27357 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27364 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27366 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27372 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27377 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27382 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27383 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27384 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27393 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27398 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27409 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27416 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27440 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27443 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27460 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27491 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27498 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27501 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27504 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27508 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27519 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27538 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27757 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27775 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27777 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27785 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27788 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27797 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27804 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27811 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27839 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27840 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27844 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27856 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27870 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27932 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27965 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28053 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28066 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28099 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28163 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28165 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28203 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28234 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28256 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28315 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28325 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28335 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28433 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28507 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28556 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28630 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28670 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28676 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28734 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28741 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28743 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28767 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28770 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28771 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28817 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28832 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28836 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28842 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28848 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28894 | 1 | — | 0450-conversion.js |
| fuelFrom | 28895 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28898 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28917 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28919 | 5 | — | 0460-statistics-1.js |
| statNum | 28925 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28940 | 5 | — | 0460-statistics-1.js |
| statVal | 28949 | 4 | — | 0460-statistics-1.js |
| statPlain | 28961 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28972 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28984 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28996 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29009 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29016 | 4 | — | 0460-statistics-1.js |
| statMedian | 29026 | 1 | — | 0460-statistics-1.js |
| statSum | 29030 | 5 | — | 0460-statistics-1.js |
| statOne | 29036 | 17 | — | 0460-statistics-1.js |
| allSame | 29056 | 1 | — | 0460-statistics-1.js |
| statLine | 29059 | 17 | — | 0460-statistics-1.js |
| statR2 | 29078 | 10 | — | 0460-statistics-1.js |
| statModels | 29089 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29208 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29221 | 20 | — | 0460-statistics-1.js |
| slipKey | 29269 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29271 | 155 | — | 0460-statistics-1.js |
| importDecode | 29441 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29458 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29479 | 7 | — | 0460-statistics-1.js |
| importParse | 29487 | 33 | — | 0460-statistics-1.js |
| importFailText | 29520 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29531 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29546 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29621 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29645 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29651 | 2 | — | 0460-statistics-1.js |
| noteWord | 29655 | 1 | — | 0460-statistics-1.js |
| noteUses | 29657 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29671 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30345 | 9 | — | 0460-statistics-1.js |
| DISTS | 30355 | 7 | — | 0460-statistics-1.js |
| distCheck | 30364 | 7 | — | 0460-statistics-1.js |
| distPdf | 30372 | 14 | — | 0460-statistics-1.js |
| distMoments | 30407 | 7 | — | 0470-statistics-2.js |
| distRange | 30414 | 8 | — | 0470-statistics-2.js |
| distExpr | 30428 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30445 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30488 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30516 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30532 | 8 | — | 0470-statistics-2.js |
| tickNum | 30540 | 1 | — | 0470-statistics-2.js |
| binStep | 30544 | 10 | — | 0470-statistics-2.js |
| statPoly | 30555 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30576 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30578 | 1 | — | 0470-statistics-2.js |
| statsNow | 30584 | 1 | — | 0470-statistics-2.js |
| statsWith | 30591 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30603 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30626 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30640 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31378 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31765 | 1 | — | 0480-tools-1.js |
| toolMatches | 31766 | 6 | — | 0480-tools-1.js |
| toolTexts | 31777 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31790 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31799 | 4 | — | 0480-tools-1.js |
| toolMoment | 31808 | 1 | — | 0480-tools-1.js |
| toolCopy | 31809 | 1 | — | 0480-tools-1.js |
| toolKeep | 31810 | 1 | — | 0480-tools-1.js |
| toolMemo | 31812 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31813 | 1 | — | 0480-tools-1.js |
| itApi | 31814 | 8 | — | 0480-tools-1.js |
| loadCAD | 31823 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31829 | 4 | — | 0480-tools-1.js |
| cadApi | 31833 | 12 | — | 0480-tools-1.js |
| openCAD | 31845 | 4 | — | 0480-tools-1.js |
| pickCad | 31851 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31876 | 8 | — | 0480-tools-1.js |
| cadArrived | 31884 | 26 | — | 0480-tools-1.js |
| loadAR | 31911 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31914 | 4 | — | 0480-tools-1.js |
| arApi | 31920 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31927 | 3 | — | 0480-tools-1.js |
| loadTech | 31933 | 4 | — | 0480-tools-1.js |
| jsonOf | 31937 | 1 | — | 0480-tools-1.js |
| techApi | 31938 | 23 | — | 0480-tools-1.js |
| openTech | 31961 | 3 | — | 0480-tools-1.js |
| addToolLine | 31966 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31980 | 1 | — | 0480-tools-1.js |
| itKindOf | 31985 | 15 | — | 0480-tools-1.js |
| itWork | 32000 | 4 | — | 0480-tools-1.js |
| itPreview | 32005 | 8 | — | 0480-tools-1.js |
| itCommit | 32014 | 8 | — | 0480-tools-1.js |
| updateItBand | 32025 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32041 | 3 | — | 0480-tools-1.js |
| useTool | 32044 | 11 | — | 0480-tools-1.js |
| toolRow | 32055 | 5 | — | 0480-tools-1.js |
| openTools | 32060 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32126 | 2 | — | 0480-tools-1.js |
| PV | 32129 | 23 | — | 0480-tools-1.js |
| PHYS | 32154 | 144 | — | 0480-tools-1.js |
| sigDigits | 32299 | 8 | — | 0480-tools-1.js |
| sigRound | 32309 | 13 | — | 0480-tools-1.js |
| unitShow | 32323 | 1 | — | 0480-tools-1.js |
| supNum | 32324 | 1 | — | 0480-tools-1.js |
| unitDim | 32327 | 8 | — | 0480-tools-1.js |
| physValue | 32337 | 15 | — | 0480-tools-1.js |
| physParse | 32353 | 6 | — | 0480-tools-1.js |
| physSolve | 32360 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32401 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32602 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32603 | 1 | — | 0480-tools-1.js |
| prRng | 32606 | 5 | — | 0480-tools-1.js |
| prGcd | 32611 | 1 | — | 0480-tools-1.js |
| prQ | 32612 | 1 | — | 0480-tools-1.js |
| prQtext | 32613 | 1 | — | 0480-tools-1.js |
| prPoly | 32616 | 9 | — | 0480-tools-1.js |
| prMake | 32626 | 75 | — | 0480-tools-1.js |
| prSteps | 32702 | 1 | — | 0480-tools-1.js |
| prAsk | 32703 | 6 | — | 0480-tools-1.js |
| prAnswer | 32710 | 8 | — | 0480-tools-1.js |
| prParts | 32719 | 7 | — | 0480-tools-1.js |
| prJudge | 32727 | 23 | — | 0480-tools-1.js |
| prHint | 32751 | 11 | — | 0480-tools-1.js |
| prRedo | 32762 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32763 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32764 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32768 | 2 | — | 0480-tools-1.js |
| prIsIT | 32770 | 1 | — | 0480-tools-1.js |
| prSub | 32771 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32772 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32773 | 76 | — | 0480-tools-1.js |
| prAskIT | 32849 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32875 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32887 | 18 | — | 0480-tools-1.js |
| prHintIT | 32906 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32934 | 32 | — | 0480-tools-1.js |
| itGoName | 33082 | 6 | — | 0490-tools-2.js |
| itGo | 33088 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33093 | 23 | — | 0490-tools-2.js |
| openITIndex | 33116 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33130 | 13 | — | 0490-tools-2.js |
| prPrint | 33143 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33153 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33263 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33347 | 1 | — | 0490-tools-2.js |
| cardOf | 33356 | 1 | — | 0490-tools-2.js |
| levelName | 33357 | 1 | — | 0490-tools-2.js |
| openLearn | 33358 | 30 | — | 0490-tools-2.js |
| cardGraph | 33389 | 34 | — | 0490-tools-2.js |
| cardExample | 33427 | 18 | — | 0490-tools-2.js |
| cardSection | 33445 | 1 | — | 0490-tools-2.js |
| symLearned | 33462 | 1 | — | 0490-tools-2.js |
| symDictInto | 33463 | 26 | — | 0490-tools-2.js |
| symExample | 33493 | 7 | — | 0490-tools-2.js |
| symSlider | 33501 | 25 | — | 0490-tools-2.js |
| openSymCard | 33527 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33554 | 33 | — | 0490-tools-2.js |
| openCard | 33588 | 34 | — | 0490-tools-2.js |
| autoArgs | 33623 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33633 | 27 | — | 0490-tools-2.js |
| keyWhere | 33664 | 8 | — | 0490-tools-2.js |
| howShown | 33672 | 1 | — | 0490-tools-2.js |
| howGo | 33673 | 1 | — | 0490-tools-2.js |
| howRow | 33674 | 9 | — | 0490-tools-2.js |
| cardForLine | 33684 | 24 | — | 0490-tools-2.js |
| cardKeys | 33709 | 1 | — | 0490-tools-2.js |
| cardHow | 33714 | 7 | — | 0490-tools-2.js |
| lsE | 33722 | 1 | — | 0490-tools-2.js |
| lsS | 33723 | 1 | — | 0490-tools-2.js |
| ownText | 33725 | 1 | — | 0490-tools-2.js |
| lessonFill | 33736 | 10 | — | 0490-tools-2.js |
| prHow | 33748 | 1 | — | 0490-tools-2.js |
| unitSheet | 33751 | 10 | — | 0490-tools-2.js |
| newestLine | 33764 | 1 | — | 0490-tools-2.js |
| openToolId | 33765 | 1 | — | 0490-tools-2.js |
| open3dTry | 33766 | 7 | — | 0490-tools-2.js |
| needLine | 33773 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33774 | 36 | — | 0490-tools-2.js |
| openAppCard | 33810 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33829 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33834 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33842 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33854 | 8 | — | 0500-lists.js |
| openLists | 33862 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33872 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33939 | 2 | — | 0510-result-actions.js |
| copyActs | 33941 | 1 | — | 0510-result-actions.js |
| valueSheet | 33942 | 6 | — | 0510-result-actions.js |
| resultSheet | 33956 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33969 | 7 | — | 0510-result-actions.js |
| keepResult | 33983 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34156 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34361 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34398 | 11 | — | 0520-settings.js |
| fitBar | 34415 | 8 | — | 0520-settings.js |
| fitEntry | 34433 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34449 | 10 | — | 0520-settings.js |
| precisionSheet | 34460 | 14 | — | 0520-settings.js |
| cycle | 34474 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34500 | 5 | — | 0530-about.js |
| shareApp | 34506 | 6 | — | 0530-about.js |
| sendFeedback | 34514 | 9 | — | 0530-about.js |
| openAbout | 34523 | 51 | — | 0530-about.js |
| loadLicenses | 34575 | 10 | — | 0530-about.js |
| openLicenses | 34585 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34615 | 1 | — | 0540-pro.js |
| proPrompt | 34621 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34658 | 5 | — | 0540-pro.js |
| openTerms | 34666 | 1 | — | 0540-pro.js |
| cautionLine | 34672 | 4 | — | 0540-pro.js |
| joinSentences | 34677 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34682 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34694 | 1 | — | 0540-pro.js |
| PRO_LINE | 34696 | 24 | — | 0540-pro.js |
| PRO_INFO | 34721 | 32 | — | 0540-pro.js |
| proFeatures | 34757 | 7 | — | 0540-pro.js |
| proIco | 34787 | 6 | — | 0540-pro.js |
| freeFeatures | 34794 | 6 | — | 0540-pro.js |
| openPro | 34800 | 7 | — | 0540-pro.js |
| proStrip | 34811 | 18 | — | 0540-pro.js |
| fillPro | 34829 | 78 | — | 0540-pro.js |
| buyPro | 34907 | 4 | — | 0540-pro.js |
| restorePro | 34911 | 5 | — | 0540-pro.js |
| proChanged | 34917 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34933 | 30 | — | 0550-export.js |
| plainNumber | 34968 | 4 | — | 0550-export.js |
| clearHistImport | 34980 | 4 | histImport | 0550-export.js |
| importHistory | 34984 | 6 | histImport | 0550-export.js |
| csvContext | 35005 | 6 | — | 0550-export.js |
| readContext | 35011 | 13 | — | 0550-export.js |
| mapSnapshot | 35024 | 1 | — | 0550-export.js |
| fitFormOk | 35029 | 1 | — | 0550-export.js |
| histArith | 35030 | 1 | — | 0550-export.js |
| histValueOk | 35031 | 1 | — | 0550-export.js |
| saysExact | 35034 | 1 | — | 0550-export.js |
| keptValueOk | 35035 | 1 | — | 0550-export.js |
| histDec | 35043 | 1 | — | 0550-export.js |
| histKindCell | 35051 | 1 | — | 0550-export.js |
| histValueCell | 35058 | 1 | — | 0550-export.js |
| histSolFits | 35061 | 9 | — | 0550-export.js |
| histValueFits | 35073 | 21 | — | 0550-export.js |
| histToolFromFile | 35098 | 15 | — | 0550-export.js |
| exprForm | 35117 | 1 | — | 0550-export.js |
| histKeyExpr | 35118 | 1 | — | 0550-export.js |
| histFromComma | 35120 | 7 | — | 0550-export.js |
| histFromFile | 35131 | 6 | — | 0550-export.js |
| histExprFromFile | 35140 | 4 | — | 0550-export.js |
| histMinute | 35146 | 1 | — | 0550-export.js |
| histFileSame | 35159 | 23 | — | 0550-export.js |
| histAnswerKey | 35185 | 6 | — | 0550-export.js |
| histSameLine | 35194 | 2 | — | 0550-export.js |
| renumberRead | 35200 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35215 | 6 | — | 0550-export.js |
| parseHistoryFile | 35222 | 91 | — | 0550-export.js |
| histCsvKey | 35338 | 1 | — | 0550-export.js |
| readHistoryFile | 35347 | 85 | histPinned | 0550-export.js |
| historyFileText | 35436 | 1 | — | 0550-export.js |
| exportHistory | 35439 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35470 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35475 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35483 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35493 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35499 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35508 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35526 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35556 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35579 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35586 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35621 | 7 | — | 0570-back-pause.js |
| resetKeys | 35632 | 5 | — | 0570-back-pause.js |
| resetSheet | 35637 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35662 | 12 | — | 0570-back-pause.js |
| undoReady | 35676 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35680 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35682 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35685 | 7 | — | 0570-back-pause.js |
| resetAll | 35692 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35722 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35731 | 23 | — | 0570-back-pause.js |
| defsOf | 35754 | 1 | — | 0570-back-pause.js |
| namesGone | 35756 | 10 | — | 0570-back-pause.js |
| putBackLater | 35769 | 7 | — | 0570-back-pause.js |
| lostSheet | 35778 | 10 | — | 0570-back-pause.js |
| resetUndo | 35788 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35849 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35858 | 4 | — | 0570-back-pause.js |
| plainObj | 35862 | 1 | — | 0570-back-pause.js |
| keptInner | 35864 | 1 | — | 0570-back-pause.js |
| nameOk | 35866 | 1 | — | 0570-back-pause.js |
| textOk | 35867 | 1 | — | 0570-back-pause.js |
| defVarOk | 35868 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35869 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35872 | 2 | — | 0570-back-pause.js |
| backupValue | 35875 | 57 | — | 0570-back-pause.js |
| backupCheck | 35935 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35984 | 4 | — | 0570-back-pause.js |
| utf8Size | 36009 | 10 | — | 0570-back-pause.js |
| megabytes | 36019 | 1 | — | 0570-back-pause.js |
| groupedInt | 36020 | 1 | — | 0570-back-pause.js |
| backupOver | 36022 | 35 | — | 0570-back-pause.js |
| backupData | 36058 | 24 | — | 0570-back-pause.js |
| backupExport | 36082 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36119 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36133 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36151 | 13 | — | 0570-back-pause.js |
| backupArrived | 36165 | 7 | — | 0570-back-pause.js |
| backupSheet | 36173 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36203 | 1 | — | 0570-back-pause.js |
| defineEach | 36205 | 12 | — | 0570-back-pause.js |
| backupApply | 36217 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36268 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36269 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36302 | 3 | — | 0580-boot.js |
| activeSkin | 36305 | 1 | — | 0580-boot.js |
| skinFace | 36307 | 6 | — | 0580-boot.js |
| openSettingAt | 36314 | 8 | — | 0580-boot.js |
| openThemes | 36323 | 5 | — | 0580-boot.js |
| closeSkinTip | 36333 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36334 | 21 | skinTip | 0580-boot.js |
| tellBars | 36358 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36368 | 7 | — | 0580-boot.js |
| addKeyHint | 36376 | 4 | — | 0580-boot.js |
| syncKeyHints | 36380 | 6 | — | 0580-boot.js |
| fitKeyHints | 36388 | 13 | — | 0580-boot.js |
| applyTheme | 36402 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36433 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36457 | 20 | — | 0580-boot.js |
| chooseLanguage | 36480 | 5 | — | 0580-boot.js |
| langAutoLabel | 36486 | 5 | — | 0580-boot.js |
| langAutoNote | 36491 | 1 | — | 0580-boot.js |
| setLanguage | 36492 | 25 | — | 0580-boot.js |
| boot | 36541 | 28 | — | 0580-boot.js |
| startupMark | 36574 | 8 | — | 0580-boot.js |
| startEngine | 36582 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
