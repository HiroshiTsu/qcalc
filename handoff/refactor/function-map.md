# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,874、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24493 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32578 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31589 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25910 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5660 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24237 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33470 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27359 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29392 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14576 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36312 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17939 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26569 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23322 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9584 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20628 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34607 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22315 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21400 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18162 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23114 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12017 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31187 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27731 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18726 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34304 | 146 | tools | 0480-tools-1.js |
| revShells | 17418 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17682 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4989 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15280 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12186 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29629 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11326 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27912 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8700 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28025 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31461 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13328 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38501 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5589 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5589 | 3 | 2 | commit, commitWork |
| skinTip | 38566 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5589 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12675 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13328 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37204 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 46 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28814 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36718 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5589 | 2 | 1 | commitWork |
| flashTimer | 5954 | 2 | 1 | flashRecorded |
| iRad | 15686 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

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
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 72 | — | 0090-elements-2.js |
| withNotes | 3836 | 10 | — | 0090-elements-2.js |
| previewFor | 3848 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3873 | 9 | — | 0090-elements-2.js |
| previewRefs | 3885 | 9 | — | 0090-elements-2.js |
| runPreview | 3894 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3932 | 17 | — | 0090-elements-2.js |
| resultOf | 3951 | 1 | — | 0090-elements-2.js |
| shownText | 3952 | 6 | — | 0090-elements-2.js |
| displayResult | 3958 | 7 | — | 0090-elements-2.js |
| copyResultText | 3967 | 5 | — | 0090-elements-2.js |
| latexOf | 3975 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4009 | 20 | — | 0090-elements-2.js |
| ungroupText | 4031 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4037 | 4 | — | 0090-elements-2.js |
| resultText | 4041 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4052 | 40 | — | 0090-elements-2.js |
| supText | 4105 | 1 | — | 0090-elements-2.js |
| topApprox | 4107 | 13 | — | 0090-elements-2.js |
| answerWords | 4123 | 6 | — | 0090-elements-2.js |
| resultLines | 4130 | 7 | — | 0090-elements-2.js |
| hasUnits | 4138 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4144 | 7 | — | 0090-elements-2.js |
| numberNodes | 4154 | 41 | — | 0090-elements-2.js |
| plainInto | 4196 | 14 | — | 0090-elements-2.js |
| groupText | 4216 | 14 | — | 0090-elements-2.js |
| mathWords | 4234 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4298 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4329 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4366 | 7 | — | 0090-elements-2.js |
| showResult | 4373 | 20 | — | 0090-elements-2.js |
| showReply | 4393 | 1 | — | 0090-elements-2.js |
| fitLines | 4396 | 33 | — | 0090-elements-2.js |
| isMathWord | 4432 | 1 | — | 0090-elements-2.js |
| mathResult | 4435 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4646 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4647 | 6 | — | 0090-elements-2.js |
| argName | 4733 | 8 | — | 0090-elements-2.js |
| argNames | 4741 | 1 | — | 0090-elements-2.js |
| kindText | 4742 | 7 | — | 0090-elements-2.js |
| localMessage | 4751 | 16 | — | 0090-elements-2.js |
| sayable | 4775 | 1 | — | 0090-elements-2.js |
| POLE | 4776 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4777 | 1 | — | 0090-elements-2.js |
| typedCall | 4779 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4783 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4794 | 1 | — | 0100-giac-1.js |
| casKind | 4798 | 4 | — | 0100-giac-1.js |
| lateReply | 4802 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4804 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4817 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4818 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4828 | 7 | — | 0100-giac-1.js |
| casHint | 4836 | 13 | — | 0100-giac-1.js |
| casLoad | 4852 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4856 | 9 | — | 0100-giac-1.js |
| casFailText | 4867 | 1 | — | 0100-giac-1.js |
| casPlain | 4874 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4875 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4880 | 6 | — | 0100-giac-1.js |
| casChecks | 4889 | 1 | — | 0100-giac-1.js |
| casSame | 4890 | 1 | — | 0100-giac-1.js |
| casClose | 4890 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4891 | 1 | — | 0100-giac-1.js |
| casCheck | 4891 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4898 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4928 | 21 | — | 0100-giac-1.js |
| casAngled | 4954 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4960 | 16 | — | 0100-giac-1.js |
| casSigned | 4979 | 9 | — | 0100-giac-1.js |
| casTry | 4989 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5137 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5160 | 64 | — | 0100-giac-1.js |
| whyNone | 5225 | 6 | — | 0100-giac-1.js |
| topArgs | 5232 | 10 | — | 0100-giac-1.js |
| orderNote | 5244 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5247 | 1 | — | 0100-giac-1.js |
| engineForm | 5248 | 1 | — | 0100-giac-1.js |
| exactAgain | 5259 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5270 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5308 | 15 | — | 0100-giac-1.js |
| quantityName | 5323 | 1 | — | 0100-giac-1.js |
| dimText | 5325 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5337 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5347 | 11 | — | 0100-giac-1.js |
| targetOf | 5358 | 18 | — | 0100-giac-1.js |
| dimSum | 5377 | 1 | — | 0100-giac-1.js |
| powersOf | 5378 | 1 | — | 0100-giac-1.js |
| sourceOf | 5380 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5399 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5400 | 1 | — | 0100-giac-1.js |
| otherKind | 5401 | 1 | — | 0100-giac-1.js |
| nearKind | 5404 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5442 | 25 | — | 0100-giac-1.js |
| showPreview | 5475 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5487 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5488 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5489 | 36 | — | 0100-giac-1.js |
| inchHint | 5528 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5542 | 1 | — | 0100-giac-1.js |
| symbolNote | 5545 | 21 | — | 0100-giac-1.js |
| inNote | 5567 | 4 | — | 0100-giac-1.js |
| inchNote | 5571 | 10 | — | 0100-giac-1.js |
| cutMessage | 5582 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5604 | 1 | — | 0100-giac-1.js |
| fieldStep | 5605 | 1 | — | 0100-giac-1.js |
| later | 5606 | 1 | — | 0100-giac-1.js |
| waits | 5607 | 1 | — | 0100-giac-1.js |
| commit | 5628 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5647 | 7 | — | 0100-giac-1.js |
| exactCame | 5657 | 3 | — | 0100-giac-1.js |
| commitWork | 5660 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5946 | 1 | — | 0100-giac-1.js |
| keptStale | 5947 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5951 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5955 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5965 | 12 | — | 0100-giac-1.js |
| keepLine | 5977 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6018 | 20 | — | 0100-giac-1.js |
| releaseKept | 6040 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6072 | 1 | — | 0100-giac-1.js |
| keptCut | 6079 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6130 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6155 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6183 | 16 | — | 0100-giac-1.js |
| definitionMade | 6199 | 27 | — | 0100-giac-1.js |
| setInput | 6226 | 12 | — | 0100-giac-1.js |
| hasAns | 6244 | 1 | — | 0110-giac-2.js |
| ansResolved | 6245 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6266 | 7 | — | 0110-giac-2.js |
| announce | 6298 | 7 | — | 0110-giac-2.js |
| formBoxes | 6331 | 1 | — | 0110-giac-2.js |
| cfRow | 6333 | 1 | — | 0110-giac-2.js |
| cfCol | 6334 | 1 | — | 0110-giac-2.js |
| cfOp | 6335 | 1 | — | 0110-giac-2.js |
| cfBig | 6336 | 1 | — | 0110-giac-2.js |
| cfT | 6337 | 1 | — | 0110-giac-2.js |
| cfLbl | 6338 | 1 | — | 0110-giac-2.js |
| textWidth | 6438 | 1 | — | 0110-giac-2.js |
| cfTeX | 6440 | 1 | — | 0110-giac-2.js |
| renderTeX | 6441 | 4 | — | 0110-giac-2.js |
| scanBox | 6449 | 11 | — | 0110-giac-2.js |
| boxText | 6461 | 5 | — | 0110-giac-2.js |
| asUnknown | 6469 | 5 | — | 0110-giac-2.js |
| formUnknown | 6477 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6479 | 9 | — | 0110-giac-2.js |
| formVar | 6489 | 5 | — | 0110-giac-2.js |
| formValue | 6494 | 10 | — | 0110-giac-2.js |
| eqNames | 6505 | 4 | — | 0110-giac-2.js |
| countEq | 6509 | 1 | — | 0110-giac-2.js |
| formProblems | 6511 | 36 | — | 0110-giac-2.js |
| formMissing | 6548 | 9 | — | 0110-giac-2.js |
| openForm | 6558 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6681 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6743 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6767 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6817 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6821 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6856 | 7 | — | 0110-giac-2.js |
| showCellPos | 6863 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6868 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6897 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6907 | 1 | — | 0110-giac-2.js |
| buildEquations | 6908 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6942 | 2 | — | 0110-giac-2.js |
| removeEquation | 6944 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6955 | 6 | — | 0110-giac-2.js |
| eqSide | 6962 | 5 | — | 0110-giac-2.js |
| solveExpr | 6967 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6981 | 4 | — | 0110-giac-2.js |
| closeForm | 6985 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6997 | 4 | — | 0110-giac-2.js |
| focusBox | 7004 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7013 | 11 | — | 0110-giac-2.js |
| formEnter | 7027 | 17 | — | 0110-giac-2.js |
| formChanged | 7044 | 68 | — | 0110-giac-2.js |
| revealResult | 7116 | 14 | — | 0110-giac-2.js |
| formInsert | 7131 | 17 | — | 0110-giac-2.js |
| formCalculate | 7148 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7181 | 8 | — | 0110-giac-2.js |
| formRestore | 7189 | 8 | — | 0110-giac-2.js |
| formRemember | 7198 | 19 | — | 0110-giac-2.js |
| keepDraft | 7220 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7225 | 5 | — | 0110-giac-2.js |
| formStep | 7231 | 14 | — | 0110-giac-2.js |
| formClear | 7245 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7256 | 23 | — | 0110-giac-2.js |
| matrixCells | 7280 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7290 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7303 | 8 | — | 0110-giac-2.js |
| tableIn | 7320 | 18 | — | 0110-giac-2.js |
| splitRow | 7338 | 1 | — | 0110-giac-2.js |
| pasteValue | 7345 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7353 | 10 | — | 0110-giac-2.js |
| pastedValues | 7364 | 7 | — | 0110-giac-2.js |
| pastedCells | 7372 | 8 | — | 0110-giac-2.js |
| pasteText | 7382 | 6 | — | 0110-giac-2.js |
| clipApi | 7391 | 1 | — | 0110-giac-2.js |
| clipShow | 7394 | 4 | — | 0110-giac-2.js |
| clipLook | 7398 | 8 | — | 0110-giac-2.js |
| clipPaste | 7406 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7419 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7488 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7497 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7526 | 27 | — | 0110-giac-2.js |
| parseBlock | 7554 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7568 | 21 | — | 0110-giac-2.js |
| formPaste | 7589 | 28 | — | 0110-giac-2.js |
| splitTop | 7619 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7630 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7673 | 9 | — | 0110-giac-2.js |
| hasX | 7688 | 1 | — | 0110-giac-2.js |
| r6 | 7689 | 1 | — | 0110-giac-2.js |
| eqVars | 7690 | 4 | — | 0110-giac-2.js |
| formGraphable | 7694 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7714 | 12 | — | 0110-giac-2.js |
| around | 7726 | 1 | — | 0110-giac-2.js |
| pairText | 7727 | 1 | — | 0110-giac-2.js |
| formGraph | 7728 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7812 | 11 | — | 0120-giac-3.js |
| plotSystem | 7824 | 15 | — | 0120-giac-3.js |
| matrixRows | 7850 | 15 | — | 0120-giac-3.js |
| graphRoute | 7865 | 39 | — | 0120-giac-3.js |
| graphOf | 7904 | 23 | — | 0120-giac-3.js |
| graphLabel | 7928 | 2 | — | 0120-giac-3.js |
| plottable | 7935 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7944 | 1 | — | 0120-giac-3.js |
| beforeClose | 7946 | 4 | — | 0120-giac-3.js |
| selectBox | 7952 | 17 | — | 0120-giac-3.js |
| firstPart | 7971 | 1 | — | 0120-giac-3.js |
| referenceParts | 7985 | 1 | — | 0120-giac-3.js |
| referenceText | 7986 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7987 | 1 | — | 0120-giac-3.js |
| lineRefs | 7989 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7990 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8017 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8039 | 1 | — | 0120-giac-3.js |
| refsPut | 8041 | 22 | — | 0120-giac-3.js |
| putAns | 8067 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8078 | 1 | — | 0120-giac-3.js |
| isOwnName | 8089 | 1 | — | 0120-giac-3.js |
| ansApart | 8090 | 1 | — | 0120-giac-3.js |
| ansFixed | 8091 | 12 | — | 0120-giac-3.js |
| ansNot | 8103 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8117 | 1 | — | 0120-giac-3.js |
| hasConstant | 8150 | 4 | — | 0120-giac-3.js |
| rowValue | 8155 | 9 | — | 0120-giac-3.js |
| insertText | 8168 | 1 | — | 0120-giac-3.js |
| wrapValue | 8169 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8172 | 7 | — | 0120-giac-3.js |
| roundHowText | 8180 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8186 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8192 | 1 | — | 0120-giac-3.js |
| sureZeros | 8197 | 5 | — | 0120-giac-3.js |
| farFrom | 8203 | 8 | — | 0120-giac-3.js |
| halfUlp | 8212 | 1 | — | 0120-giac-3.js |
| keptValue | 8220 | 10 | — | 0120-giac-3.js |
| applyUnc | 8232 | 1 | — | 0120-giac-3.js |
| settlePM | 8237 | 1 | — | 0120-giac-3.js |
| settleUnc | 8242 | 23 | — | 0120-giac-3.js |
| pmRight | 8282 | 1 | — | 0120-giac-3.js |
| lossKind | 8283 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8298 | 1 | — | 0120-giac-3.js |
| lossFound | 8302 | 18 | — | 0120-giac-3.js |
| settleLoss | 8322 | 35 | — | 0120-giac-3.js |
| lossPreview | 8359 | 6 | — | 0120-giac-3.js |
| decParts | 8367 | 1 | — | 0120-giac-3.js |
| sigDigits | 8369 | 1 | — | 0120-giac-3.js |
| roundSig | 8371 | 1 | — | 0120-giac-3.js |
| decAgree | 8373 | 1 | — | 0120-giac-3.js |
| curPrecision | 8375 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8379 | 1 | — | 0120-giac-3.js |
| ansBack | 8395 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8413 | 1 | — | 0120-giac-3.js |
| bigGet | 8419 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8422 | 1 | — | 0120-giac-3.js |
| bigTried | 8423 | 1 | — | 0120-giac-3.js |
| hpGet | 8424 | 1 | — | 0120-giac-3.js |
| selUnc | 8428 | 5 | — | 0120-giac-3.js |
| lineUsable | 8434 | 1 | — | 0120-giac-3.js |
| refApprox | 8436 | 7 | — | 0120-giac-3.js |
| refineRefs | 8447 | 36 | — | 0120-giac-3.js |
| askExact | 8493 | 8 | — | 0120-giac-3.js |
| askValue | 8501 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8510 | 12 | — | 0120-giac-3.js |
| knowSure | 8524 | 26 | — | 0120-giac-3.js |
| sureRefs | 8551 | 6 | — | 0120-giac-3.js |
| lineAgain | 8562 | 1 | — | 0120-giac-3.js |
| ungrouped | 8563 | 1 | — | 0120-giac-3.js |
| bigExact | 8564 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8605 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8617 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8623 | 4 | — | 0120-giac-3.js |
| insertResult | 8628 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8667 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8676 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8678 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8684 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8685 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8693 | 1 | — | 0120-giac-3.js |
| renderHistory | 8701 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8740 | 4 | — | 0120-giac-3.js |
| drawOlder | 8744 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8759 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8763 | 12 | — | 0120-giac-3.js |
| historyItem | 8776 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8839 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8865 | 16 | — | 0120-giac-3.js |
| oneItems | 8888 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8889 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8890 | 11 | — | 0120-giac-3.js |
| oneLines | 8901 | 14 | — | 0120-giac-3.js |
| edgeFade | 8917 | 6 | — | 0120-giac-3.js |
| fadeSel | 8927 | 1 | — | 0120-giac-3.js |
| fadesIn | 8928 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8941 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8953 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8984 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9036 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9037 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9045 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9080 | 1 | — | 0120-giac-3.js |
| historyMenu | 9081 | 93 | — | 0120-giac-3.js |
| functionOfX | 9177 | 8 | — | 0120-giac-3.js |
| outerParens | 9186 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9205 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9264 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9274 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9284 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9297 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9302 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9314 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9316 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9329 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9332 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9352 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9358 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9359 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9366 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9396 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9397 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9401 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9419 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9537 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9584 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9775 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9837 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9872 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9893 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11007 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11021 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11024 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11030 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11031 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11048 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11052 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11053 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11065 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11075 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11137 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11177 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11310 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11352 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11359 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11360 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11372 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11373 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11374 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11375 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11381 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11407 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11421 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11428 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11444 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11512 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11554 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11563 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11572 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11581 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11591 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11607 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11615 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11621 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11637 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11642 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11654 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11655 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11657 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11660 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11666 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11679 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11680 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11682 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11689 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11707 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11718 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11723 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11737 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11753 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11760 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11768 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11769 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11818 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11820 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11867 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11885 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11893 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11914 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11915 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11928 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11944 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11978 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11992 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11999 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12000 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12012 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12017 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12178 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12188 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12206 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12215 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12236 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12242 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12263 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12269 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12279 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12294 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12326 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12331 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12370 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12400 | 4 | — | 0150-a-line-of-the.js |
| layers | 12404 | 17 | — | 0150-a-line-of-the.js |
| panel | 12423 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12468 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12543 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12551 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12568 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12619 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12649 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12676 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12681 | 14 | — | 0160-examples.js |
| runStarter | 12695 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12705 | 1 | — | 0160-examples.js |
| useExample | 12847 | 4 | — | 0160-examples.js |
| openExamples | 12851 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12887 | 8 | — | 0170-catalogs.js |
| readCatalog | 12895 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12949 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12957 | 7 | — | 0170-catalogs.js |
| catName | 13005 | 1 | — | 0170-catalogs.js |
| openCatalog | 13167 | 68 | — | 0170-catalogs.js |
| localName | 13240 | 8 | — | 0170-catalogs.js |
| catalogRow | 13248 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13288 | 6 | — | 0170-catalogs.js |
| argSep | 13296 | 1 | — | 0170-catalogs.js |
| syntaxText | 13297 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13308 | 4 | — | 0170-catalogs.js |
| useItem | 13312 | 5 | — | 0170-catalogs.js |
| unitText | 13355 | 5 | — | 0170-catalogs.js |
| loadSugData | 13360 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13367 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13395 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13411 | 15 | — | 0170-catalogs.js |
| unitsIn | 13428 | 14 | — | 0170-catalogs.js |
| unitNote | 13442 | 1 | — | 0170-catalogs.js |
| conversionChips | 13470 | 13 | — | 0170-catalogs.js |
| nameChips | 13485 | 40 | — | 0170-catalogs.js |
| unitCategory | 13526 | 4 | — | 0170-catalogs.js |
| showSuggest | 13530 | 11 | — | 0170-catalogs.js |
| applySuggest | 13542 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13569 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13611 | 62 | — | 0170-catalogs.js |
| argContext | 13679 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13697 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13734 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13766 | 1 | — | 0180-plot.js |
| topParts | 13768 | 12 | — | 0180-plot.js |
| topEquals | 13781 | 9 | — | 0180-plot.js |
| polarText | 13791 | 1 | — | 0180-plot.js |
| lineItems | 13793 | 28 | — | 0180-plot.js |
| equal2dKey | 13825 | 1 | — | 0180-plot.js |
| equal2dFor | 13826 | 9 | — | 0180-plot.js |
| plotItems | 13835 | 7 | — | 0180-plot.js |
| itemDefines | 13845 | 1 | — | 0180-plot.js |
| boxKind | 13860 | 1 | — | 0180-plot.js |
| tRange | 13862 | 1 | — | 0180-plot.js |
| sampleCurve | 13864 | 28 | — | 0180-plot.js |
| marchCells | 13894 | 48 | — | 0180-plot.js |
| gridAxis | 13942 | 1 | — | 0180-plot.js |
| computeImplicit | 13944 | 50 | — | 0180-plot.js |
| implicitWindow | 13995 | 8 | — | 0180-plot.js |
| shownExpr | 14006 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14018 | 1 | — | 0190-sliders.js |
| fkLetters | 14021 | 4 | — | 0190-sliders.js |
| sliderLetters | 14025 | 10 | — | 0190-sliders.js |
| withSliders | 14036 | 4 | — | 0190-sliders.js |
| sliderOf | 14043 | 9 | — | 0190-sliders.js |
| sliderSet | 14052 | 5 | — | 0190-sliders.js |
| sliderValues | 14057 | 5 | — | 0190-sliders.js |
| sliderShown | 14062 | 1 | — | 0190-sliders.js |
| sliderBox | 14065 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14193 | 22 | — | 0190-sliders.js |
| sliderGif | 14217 | 39 | — | 0190-sliders.js |
| frameWithBand | 14257 | 12 | — | 0190-sliders.js |
| closedCurve | 14271 | 6 | — | 0190-sliders.js |
| selfCrossings | 14283 | 35 | — | 0190-sliders.js |
| crossesItself | 14318 | 40 | — | 0190-sliders.js |
| polarCover | 14367 | 42 | — | 0190-sliders.js |
| overlapShare | 14409 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14449 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14480 | 1 | — | 0190-sliders.js |
| curveValue | 14481 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14502 | 23 | — | 0190-sliders.js |
| computeCurves | 14525 | 12 | — | 0190-sliders.js |
| curvesBox | 14538 | 8 | — | 0190-sliders.js |
| drawCurves | 14546 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14566 | 10 | — | 0190-sliders.js |
| openPlot | 14576 | 213 | — | 0190-sliders.js |
| openPlotWith | 14797 | 30 | — | 0190-sliders.js |
| askEngine | 14832 | 4 | — | 0190-sliders.js |
| askNumber | 14841 | 4 | — | 0190-sliders.js |
| askText | 14847 | 1 | — | 0190-sliders.js |
| withoutC | 14851 | 8 | — | 0190-sliders.js |
| applyPending | 14860 | 45 | — | 0190-sliders.js |
| compute | 14905 | 98 | — | 0190-sliders.js |
| autoView | 15003 | 50 | — | 0190-sliders.js |
| ctlRoom | 15054 | 4 | — | 0190-sliders.js |
| withoutRoom | 15059 | 5 | — | 0190-sliders.js |
| gifRoom | 15065 | 5 | — | 0190-sliders.js |
| niceStep | 15070 | 6 | — | 0190-sliders.js |
| fmt | 15077 | 7 | — | 0190-sliders.js |
| gridValues | 15086 | 8 | — | 0190-sliders.js |
| viewOk | 15095 | 4 | — | 0190-sliders.js |
| draw | 15099 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15210 | 27 | — | 0190-sliders.js |
| shortValue | 15239 | 10 | — | 0190-sliders.js |
| zoom | 15249 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15280 | 134 | — | 0190-sliders.js |
| showPoint | 15414 | 22 | — | 0190-sliders.js |
| setItems | 15437 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15469 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15517 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15518 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15523 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15539 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15543 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15544 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15559 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15588 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15598 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15623 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15690 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15696 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15707 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15718 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15728 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15754 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15772 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15796 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15808 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15817 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15820 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15822 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15830 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15850 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15873 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15883 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15897 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15925 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15931 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15954 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15956 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15976 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15999 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16005 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16012 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16034 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16065 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16071 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16081 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16113 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16133 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16135 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16145 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16163 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16171 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16178 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16195 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16207 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16220 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16222 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16227 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16233 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16234 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16236 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16237 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16244 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16254 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16262 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16314 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16319 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16327 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16342 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16374 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16443 | 65 | — | 0230-area.js |
| syncAreaBox | 16509 | 8 | — | 0230-area.js |
| setAreaOpen | 16519 | 11 | — | 0230-area.js |
| revToggled | 16532 | 11 | — | 0230-area.js |
| revFailed | 16551 | 6 | — | 0230-area.js |
| revLit | 16557 | 1 | — | 0230-area.js |
| revTo3d | 16558 | 25 | — | 0230-area.js |
| revHint | 16585 | 13 | — | 0230-area.js |
| revReady | 16600 | 7 | — | 0230-area.js |
| buildShapes | 16611 | 27 | — | 0230-area.js |
| buildShapes2d | 16638 | 1 | — | 0230-area.js |
| drawShape2d | 16641 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16653 | 23 | — | 0230-area.js |
| areaG | 16676 | 1 | — | 0230-area.js |
| areaTyped | 16680 | 1 | — | 0230-area.js |
| areaPairChanged | 16681 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16753 | 16 | — | 0230-area.js |
| findCrossings | 16773 | 44 | — | 0230-area.js |
| crossingsOver | 16820 | 12 | — | 0230-area.js |
| niceNumber | 16834 | 14 | — | 0230-area.js |
| short | 16848 | 1 | — | 0230-area.js |
| splitRoots | 16850 | 8 | — | 0230-area.js |
| computeArea | 16861 | 12 | — | 0230-area.js |
| areaNotDrawn | 16874 | 10 | — | 0230-area.js |
| areaKey | 16885 | 4 | — | 0230-area.js |
| showAreaMode | 16889 | 7 | — | 0230-area.js |
| setAreaMode | 16896 | 11 | — | 0230-area.js |
| revealArea | 16908 | 9 | — | 0230-area.js |
| computeAreaOnly | 16918 | 95 | — | 0230-area.js |
| seriesY | 17015 | 11 | — | 0230-area.js |
| drawArea | 17026 | 88 | — | 0230-area.js |
| fmtK | 17115 | 5 | — | 0230-area.js |
| revState | 17121 | 4 | — | 0230-area.js |
| revUndoable | 17125 | 12 | — | 0230-area.js |
| revRestore | 17137 | 7 | — | 0230-area.js |
| revOpen | 17145 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17164 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17165 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17167 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17172 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17184 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17187 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17200 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17215 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17264 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17271 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17278 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17289 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17312 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17333 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17347 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17357 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17361 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17416 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17418 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17564 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17591 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17682 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17828 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17860 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17873 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17889 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17890 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17892 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17904 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17917 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17924 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17928 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17939 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18145 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18162 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18328 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18346 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18349 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18373 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18393 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18400 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18425 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18438 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18504 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18617 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18652 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18665 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18695 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18717 | 1 | — | 0260-volume.js |
| shapeTo3d | 18719 | 7 | — | 0260-volume.js |
| buildVolume3d | 18726 | 146 | — | 0260-volume.js |
| volumeAuto | 18874 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18886 | 7 | — | 0260-volume.js |
| drawSphere | 18895 | 26 | — | 0260-volume.js |
| clearVolume | 18922 | 8 | — | 0260-volume.js |
| setVolumeShade | 18932 | 15 | — | 0260-volume.js |
| solidNow | 18955 | 7 | — | 0260-volume.js |
| showSolidValues | 18962 | 17 | — | 0260-volume.js |
| solidRefresh | 18980 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18985 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18992 | 30 | — | 0260-volume.js |
| volumeSetup | 19023 | 10 | — | 0260-volume.js |
| realRegion | 19043 | 10 | — | 0260-volume.js |
| findRealRegion | 19053 | 58 | — | 0260-volume.js |
| signChanges | 19112 | 9 | — | 0260-volume.js |
| polar | 19121 | 1 | — | 0260-volume.js |
| regionExpr | 19124 | 6 | — | 0260-volume.js |
| regionNumeric | 19132 | 10 | — | 0260-volume.js |
| regionDigits | 19143 | 1 | — | 0260-volume.js |
| regionExact | 19149 | 1 | — | 0260-volume.js |
| regionIntegral | 19152 | 8 | — | 0260-volume.js |
| aboutValue | 19161 | 1 | — | 0260-volume.js |
| computeVolume | 19164 | 32 | — | 0260-volume.js |
| encOffer | 19199 | 9 | — | 0260-volume.js |
| computeSurface | 19210 | 71 | — | 0260-volume.js |
| encD | 19304 | 1 | — | 0260-volume.js |
| encGrid | 19306 | 5 | — | 0260-volume.js |
| encParts | 19312 | 22 | — | 0260-volume.js |
| encEdge | 19336 | 14 | — | 0260-volume.js |
| nearSimples | 19351 | 12 | — | 0260-volume.js |
| nearSimple | 19363 | 1 | — | 0260-volume.js |
| shiftSq | 19365 | 1 | — | 0260-volume.js |
| encValues | 19367 | 1 | — | 0260-volume.js |
| encRound | 19369 | 39 | — | 0260-volume.js |
| encRect | 19410 | 33 | — | 0260-volume.js |
| encSum | 19445 | 28 | — | 0260-volume.js |
| encNumeric | 19475 | 6 | — | 0260-volume.js |
| encText | 19482 | 12 | — | 0260-volume.js |
| encExpr | 19496 | 13 | — | 0260-volume.js |
| encIntegral | 19511 | 20 | — | 0260-volume.js |
| encRegion | 19534 | 34 | — | 0260-volume.js |
| computeEnclosed | 19569 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19659 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19660 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19673 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19685 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19706 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19708 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19808 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19881 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19898 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19898 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19900 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19908 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19923 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19931 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19937 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19972 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19982 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19994 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20078 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20084 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20093 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20172 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20174 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20183 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20208 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20239 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20305 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20325 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20338 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20349 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20350 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20356 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20414 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20415 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20415 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20416 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20417 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20418 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20419 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20456 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20470 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20471 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20477 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20501 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20510 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20545 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20552 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20555 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20562 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20580 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20587 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20615 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20622 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20627 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20628 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20818 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20831 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20881 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20889 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20905 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20939 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20957 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20958 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20965 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20971 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20983 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20988 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21003 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21022 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21043 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21093 | 10 | — | 0290-3d-plot-1.js |
| labText | 21104 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21107 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21108 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21119 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21134 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21139 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21158 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21173 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21202 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21204 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21206 | 1 | — | 0290-3d-plot-1.js |
| digits | 21208 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21218 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21222 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21229 | 29 | — | 0290-3d-plot-1.js |
| digText | 21259 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21268 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21270 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21272 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21276 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21288 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21368 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21377 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21393 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21400 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21573 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21600 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21629 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21650 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21662 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21675 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21688 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21746 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21749 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21778 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21856 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21887 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21928 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21973 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21980 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21986 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21995 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22000 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22006 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22007 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22008 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22012 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22013 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22014 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22022 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22074 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22098 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22155 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22185 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22218 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22242 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22249 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22308 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22315 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22526 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22545 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22588 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22591 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22592 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22594 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22598 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22604 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22719 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22768 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22788 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22923 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22936 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22993 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23114 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23279 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23322 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23523 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23544 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23546 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23557 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23576 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23607 | 1 | — | 0310-3d-plot-3.js |
| pp | 23609 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23612 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23619 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23629 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23636 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23674 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23714 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23722 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23729 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23759 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23761 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23768 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23785 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23799 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23874 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23989 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24059 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24088 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24141 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24166 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24225 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24237 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24489 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24493 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25280 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25293 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25314 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25345 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25565 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25566 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25568 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25577 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25578 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25580 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25583 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25584 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25590 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25601 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25602 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25615 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25648 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25662 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25682 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25705 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25729 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25749 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25766 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25771 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25777 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25792 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25809 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25835 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25846 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25870 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25883 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25910 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26453 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26459 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26461 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26480 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26538 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26542 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26548 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26556 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26569 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26774 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26836 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26839 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26842 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26843 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26844 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26870 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26877 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26889 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26898 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26918 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26941 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26947 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26951 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26970 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27008 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27052 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27086 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27088 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27089 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27095 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27097 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27109 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27122 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27134 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27145 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27164 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27177 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27199 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27206 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27218 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27223 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27268 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27296 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27311 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27359 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27582 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27607 | 14 | — | 0380-user-definitions.js |
| noteNames | 27622 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27641 | 8 | — | 0380-user-definitions.js |
| noArgument | 27650 | 1 | — | 0380-user-definitions.js |
| savedForm | 27652 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27657 | 30 | — | 0380-user-definitions.js |
| renameDef | 27691 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27702 | 5 | — | 0380-user-definitions.js |
| defsNow | 27708 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27714 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27730 | 1 | — | 0380-user-definitions.js |
| openDefs | 27731 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27886 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27894 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27913 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27941 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27951 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27952 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27961 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27972 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27982 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28026 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28047 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28059 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28072 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28085 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28086 | 28 | — | 0400-history-search-selection.js |
| selKey | 28119 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28120 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28144 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28169 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28177 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28206 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28214 | 12 | — | 0400-history-search-selection.js |
| selMore | 28226 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28299 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28304 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28316 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28317 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28333 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28342 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28372 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28386 | 7 | — | 0410-memory-keys.js |
| showMemory | 28393 | 10 | — | 0410-memory-keys.js |
| memOp | 28409 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28428 | 1 | — | 0410-memory-keys.js |
| memRecall | 28437 | 3 | — | 0410-memory-keys.js |
| memAdd | 28442 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28512 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28518 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28535 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28540 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28557 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28567 | 5 | — | 0420-what-is-new.js |
| CARDS | 28574 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28582 | 5 | — | 0420-what-is-new.js |
| closeNews | 28589 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28590 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28634 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28657 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28658 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28661 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28672 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28674 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28703 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28713 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28718 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28727 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28777 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28779 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28795 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28805 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28815 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28823 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28825 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28846 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28868 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28886 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28895 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28912 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28915 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28921 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28930 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28940 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28951 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28976 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28987 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29008 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29009 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29023 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29029 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29035 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29050 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29154 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29161 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29189 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29195 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29204 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29211 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29218 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29220 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29226 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29231 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29236 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29237 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29238 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29247 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29252 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29263 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29270 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29294 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29297 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29314 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29345 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29352 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29355 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29358 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29362 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29373 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29392 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29614 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29632 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29634 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29642 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29646 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29653 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29662 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29669 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29676 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29704 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29705 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29709 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29721 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29735 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29797 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29830 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29917 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29930 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29967 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29969 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29971 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29974 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29981 | 1 | — | 0440-everyday-calculations.js |
| grown | 29984 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29986 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30065 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30067 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30106 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30113 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30115 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30116 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30122 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30125 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30129 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30129 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30131 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30132 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30133 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30135 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30137 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30159 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30218 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30228 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30238 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30336 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30410 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30459 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30536 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30580 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30590 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30650 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30657 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30659 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30679 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30680 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30681 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30683 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30686 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30687 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30733 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30748 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30752 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30758 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30764 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30811 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30827 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30829 | 5 | — | 0460-statistics-1.js |
| statNum | 30835 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30850 | 5 | — | 0460-statistics-1.js |
| statVal | 30859 | 4 | — | 0460-statistics-1.js |
| statPlain | 30871 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30882 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30894 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30906 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30919 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30926 | 4 | — | 0460-statistics-1.js |
| statMedian | 30936 | 1 | — | 0460-statistics-1.js |
| statSum | 30940 | 5 | — | 0460-statistics-1.js |
| statOne | 30946 | 17 | — | 0460-statistics-1.js |
| allSame | 30966 | 1 | — | 0460-statistics-1.js |
| statLine | 30969 | 17 | — | 0460-statistics-1.js |
| statR2 | 30988 | 10 | — | 0460-statistics-1.js |
| statModels | 30999 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31119 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31133 | 1 | — | 0460-statistics-1.js |
| notePut | 31134 | 1 | — | 0460-statistics-1.js |
| noteSum | 31135 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31136 | 21 | — | 0460-statistics-1.js |
| slipKey | 31185 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31187 | 155 | — | 0460-statistics-1.js |
| importDecode | 31357 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31375 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31396 | 7 | — | 0460-statistics-1.js |
| importParse | 31404 | 33 | — | 0460-statistics-1.js |
| importFailText | 31437 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31448 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31463 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31539 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31563 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31569 | 2 | — | 0460-statistics-1.js |
| noteWord | 31573 | 1 | — | 0460-statistics-1.js |
| noteUses | 31575 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31589 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32283 | 9 | — | 0470-statistics-2.js |
| DISTS | 32293 | 7 | — | 0470-statistics-2.js |
| distCheck | 32302 | 7 | — | 0470-statistics-2.js |
| distPdf | 32310 | 14 | — | 0470-statistics-2.js |
| distMoments | 32345 | 7 | — | 0470-statistics-2.js |
| distRange | 32352 | 8 | — | 0470-statistics-2.js |
| distExpr | 32366 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32383 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32426 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32454 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32470 | 8 | — | 0470-statistics-2.js |
| tickNum | 32478 | 1 | — | 0470-statistics-2.js |
| binStep | 32482 | 10 | — | 0470-statistics-2.js |
| statPoly | 32493 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32514 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32516 | 1 | — | 0470-statistics-2.js |
| statsNow | 32522 | 1 | — | 0470-statistics-2.js |
| statsWith | 32529 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32541 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32564 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32578 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33328 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33332 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33333 | 1 | — | 0470-statistics-2.js |
| unitKind | 33344 | 1 | — | 0470-statistics-2.js |
| convUnits | 33347 | 1 | — | 0470-statistics-2.js |
| unitShort | 33349 | 1 | — | 0470-statistics-2.js |
| unitName | 33351 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33353 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33354 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33356 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33358 | 4 | — | 0470-statistics-2.js |
| plainText | 33368 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33370 | 6 | — | 0470-statistics-2.js |
| currencySign | 33377 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33382 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33384 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33387 | 1 | — | 0470-statistics-2.js |
| unitParts | 33389 | 12 | — | 0470-statistics-2.js |
| unitFind | 33402 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33416 | 33 | — | 0470-statistics-2.js |
| openConverter | 33451 | 5 | — | 0470-statistics-2.js |
| convertPane | 33463 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33470 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33923 | 1 | — | 0480-tools-1.js |
| toolMatches | 33924 | 6 | — | 0480-tools-1.js |
| toolTexts | 33935 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33948 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33957 | 4 | — | 0480-tools-1.js |
| toolMoment | 33966 | 1 | — | 0480-tools-1.js |
| toolCopy | 33967 | 1 | — | 0480-tools-1.js |
| toolKeep | 33968 | 1 | — | 0480-tools-1.js |
| toolMemo | 33970 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33971 | 1 | — | 0480-tools-1.js |
| itApi | 33972 | 8 | — | 0480-tools-1.js |
| loadCAD | 33981 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33987 | 4 | — | 0480-tools-1.js |
| cadApi | 33991 | 12 | — | 0480-tools-1.js |
| openCAD | 34003 | 4 | — | 0480-tools-1.js |
| pickCad | 34009 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34034 | 8 | — | 0480-tools-1.js |
| cadArrived | 34042 | 26 | — | 0480-tools-1.js |
| loadAR | 34069 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34072 | 4 | — | 0480-tools-1.js |
| arApi | 34078 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34085 | 3 | — | 0480-tools-1.js |
| loadTech | 34091 | 4 | — | 0480-tools-1.js |
| jsonOf | 34095 | 1 | — | 0480-tools-1.js |
| techApi | 34096 | 23 | — | 0480-tools-1.js |
| openTech | 34119 | 3 | — | 0480-tools-1.js |
| openToolLine | 34123 | 1 | — | 0480-tools-1.js |
| itKindOf | 34128 | 17 | — | 0480-tools-1.js |
| itWork | 34145 | 4 | — | 0480-tools-1.js |
| itPreview | 34150 | 8 | — | 0480-tools-1.js |
| itCommit | 34159 | 13 | — | 0480-tools-1.js |
| updateItBand | 34175 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34191 | 3 | — | 0480-tools-1.js |
| useTool | 34194 | 11 | — | 0480-tools-1.js |
| toolRow | 34205 | 5 | — | 0480-tools-1.js |
| openTools | 34210 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34276 | 2 | — | 0480-tools-1.js |
| PV | 34279 | 23 | — | 0480-tools-1.js |
| PHYS | 34304 | 146 | — | 0480-tools-1.js |
| sigDigits | 34451 | 8 | — | 0480-tools-1.js |
| sigRound | 34463 | 16 | — | 0480-tools-1.js |
| unitShow | 34480 | 1 | — | 0480-tools-1.js |
| supNum | 34481 | 1 | — | 0480-tools-1.js |
| unitDim | 34484 | 8 | — | 0480-tools-1.js |
| closedExpr | 34495 | 1 | — | 0480-tools-1.js |
| physValue | 34496 | 16 | — | 0480-tools-1.js |
| physParse | 34513 | 6 | — | 0480-tools-1.js |
| physAsk | 34532 | 1 | — | 0480-tools-1.js |
| physGate | 34534 | 21 | — | 0480-tools-1.js |
| physSolve | 34555 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34607 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34804 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34805 | 1 | — | 0480-tools-1.js |
| prRng | 34808 | 5 | — | 0480-tools-1.js |
| prGcd | 34813 | 1 | — | 0480-tools-1.js |
| prQ | 34814 | 1 | — | 0480-tools-1.js |
| prQtext | 34815 | 1 | — | 0480-tools-1.js |
| prPoly | 34818 | 9 | — | 0480-tools-1.js |
| prMake | 34828 | 75 | — | 0480-tools-1.js |
| prSteps | 34904 | 1 | — | 0480-tools-1.js |
| prAsk | 34905 | 6 | — | 0480-tools-1.js |
| prAnswer | 34912 | 8 | — | 0480-tools-1.js |
| prParts | 34921 | 7 | — | 0480-tools-1.js |
| prJudge | 34929 | 23 | — | 0480-tools-1.js |
| prHint | 34953 | 11 | — | 0480-tools-1.js |
| prRedo | 34964 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34965 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34966 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34970 | 2 | — | 0480-tools-1.js |
| prIsIT | 34972 | 1 | — | 0480-tools-1.js |
| prSub | 34973 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34974 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34975 | 76 | — | 0480-tools-1.js |
| prAskIT | 35051 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35077 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35089 | 18 | — | 0480-tools-1.js |
| prHintIT | 35108 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35136 | 32 | — | 0480-tools-1.js |
| itGoName | 35284 | 6 | — | 0490-tools-2.js |
| itGo | 35290 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35295 | 23 | — | 0490-tools-2.js |
| openITIndex | 35318 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35332 | 13 | — | 0490-tools-2.js |
| prPrint | 35345 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35355 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35465 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35549 | 1 | — | 0490-tools-2.js |
| cardOf | 35558 | 1 | — | 0490-tools-2.js |
| levelName | 35559 | 1 | — | 0490-tools-2.js |
| openLearn | 35560 | 30 | — | 0490-tools-2.js |
| cardGraph | 35591 | 37 | — | 0490-tools-2.js |
| cardExample | 35632 | 18 | — | 0490-tools-2.js |
| cardSection | 35650 | 1 | — | 0490-tools-2.js |
| symLearned | 35667 | 1 | — | 0490-tools-2.js |
| symDictInto | 35668 | 25 | — | 0490-tools-2.js |
| symExample | 35697 | 7 | — | 0490-tools-2.js |
| symSlider | 35705 | 28 | — | 0490-tools-2.js |
| openSymCard | 35734 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35761 | 33 | — | 0490-tools-2.js |
| openCard | 35795 | 34 | — | 0490-tools-2.js |
| autoArgs | 35830 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35831 | 27 | — | 0490-tools-2.js |
| keyWhere | 35862 | 8 | — | 0490-tools-2.js |
| howShown | 35870 | 1 | — | 0490-tools-2.js |
| howGo | 35871 | 1 | — | 0490-tools-2.js |
| howRow | 35872 | 9 | — | 0490-tools-2.js |
| cardForLine | 35882 | 24 | — | 0490-tools-2.js |
| cardKeys | 35907 | 1 | — | 0490-tools-2.js |
| cardHow | 35912 | 7 | — | 0490-tools-2.js |
| lsE | 35920 | 1 | — | 0490-tools-2.js |
| lsS | 35921 | 1 | — | 0490-tools-2.js |
| ownText | 35923 | 1 | — | 0490-tools-2.js |
| lessonFill | 35934 | 10 | — | 0490-tools-2.js |
| prHow | 35946 | 1 | — | 0490-tools-2.js |
| unitSheet | 35949 | 10 | — | 0490-tools-2.js |
| newestLine | 35962 | 1 | — | 0490-tools-2.js |
| openToolId | 35963 | 1 | — | 0490-tools-2.js |
| open3dTry | 35964 | 7 | — | 0490-tools-2.js |
| needLine | 35971 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35972 | 36 | — | 0490-tools-2.js |
| openAppCard | 36008 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36027 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36032 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36040 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36052 | 8 | — | 0500-lists.js |
| openLists | 36060 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36084 | 2 | — | 0510-result-actions.js |
| copyActs | 36086 | 1 | — | 0510-result-actions.js |
| valueSheet | 36087 | 6 | — | 0510-result-actions.js |
| resultSheet | 36101 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36114 | 7 | — | 0510-result-actions.js |
| keepResult | 36129 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36139 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36312 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36520 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36563 | 1 | — | 0520-settings.js |
| updateChips | 36564 | 12 | — | 0520-settings.js |
| fitBar | 36584 | 6 | — | 0520-settings.js |
| fitEntry | 36609 | 27 | — | 0520-settings.js |
| fieldInSight | 36638 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36648 | 10 | — | 0520-settings.js |
| precisionOther | 36659 | 6 | — | 0520-settings.js |
| cycle | 36665 | 7 | — | 0520-settings.js |
| quickNow | 36676 | 1 | — | 0520-settings.js |
| quickSheet | 36677 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36699 | 6 | — | 0520-settings.js |
| saveSettings | 36710 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36728 | 5 | — | 0530-about.js |
| shareApp | 36734 | 6 | — | 0530-about.js |
| sendFeedback | 36742 | 9 | — | 0530-about.js |
| openAbout | 36751 | 51 | — | 0530-about.js |
| loadLicenses | 36803 | 10 | — | 0530-about.js |
| openLicenses | 36813 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36842 | 1 | — | 0540-pro.js |
| proPrompt | 36848 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36885 | 5 | — | 0540-pro.js |
| openTerms | 36893 | 1 | — | 0540-pro.js |
| cautionLine | 36899 | 4 | — | 0540-pro.js |
| joinSentences | 36904 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36909 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36921 | 1 | — | 0540-pro.js |
| PRO_LINE | 36923 | 24 | — | 0540-pro.js |
| PRO_INFO | 36948 | 32 | — | 0540-pro.js |
| proFeatures | 36984 | 7 | — | 0540-pro.js |
| proIco | 37014 | 6 | — | 0540-pro.js |
| freeFeatures | 37021 | 6 | — | 0540-pro.js |
| openPro | 37027 | 7 | — | 0540-pro.js |
| proStrip | 37038 | 18 | — | 0540-pro.js |
| fillPro | 37056 | 78 | — | 0540-pro.js |
| buyPro | 37134 | 4 | — | 0540-pro.js |
| restorePro | 37138 | 5 | — | 0540-pro.js |
| proChanged | 37144 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37160 | 30 | — | 0550-export.js |
| plainNumber | 37195 | 4 | — | 0550-export.js |
| clearHistImport | 37207 | 4 | histImport | 0550-export.js |
| importHistory | 37211 | 6 | histImport | 0550-export.js |
| csvContext | 37232 | 6 | — | 0550-export.js |
| readContext | 37238 | 13 | — | 0550-export.js |
| mapSnapshot | 37251 | 1 | — | 0550-export.js |
| fitFormOk | 37256 | 1 | — | 0550-export.js |
| histArith | 37257 | 1 | — | 0550-export.js |
| histValueOk | 37258 | 1 | — | 0550-export.js |
| saysExact | 37261 | 1 | — | 0550-export.js |
| keptValueOk | 37262 | 1 | — | 0550-export.js |
| histDec | 37270 | 1 | — | 0550-export.js |
| histKindCell | 37278 | 1 | — | 0550-export.js |
| histValueCell | 37286 | 1 | — | 0550-export.js |
| histSolFits | 37289 | 9 | — | 0550-export.js |
| histValueFits | 37301 | 21 | — | 0550-export.js |
| histToolFromFile | 37326 | 15 | — | 0550-export.js |
| exprForm | 37345 | 1 | — | 0550-export.js |
| histKeyExpr | 37346 | 1 | — | 0550-export.js |
| histFromComma | 37348 | 7 | — | 0550-export.js |
| histFromFile | 37359 | 6 | — | 0550-export.js |
| histExprFromFile | 37368 | 4 | — | 0550-export.js |
| histMinute | 37374 | 1 | — | 0550-export.js |
| histFileSame | 37387 | 23 | — | 0550-export.js |
| histAnswerKey | 37413 | 6 | — | 0550-export.js |
| histSameLine | 37422 | 2 | — | 0550-export.js |
| renumberRead | 37428 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37443 | 6 | — | 0550-export.js |
| parseHistoryFile | 37450 | 94 | — | 0550-export.js |
| histCsvKey | 37569 | 1 | — | 0550-export.js |
| readHistoryFile | 37578 | 85 | histPinned | 0550-export.js |
| historyFileText | 37667 | 1 | — | 0550-export.js |
| exportHistory | 37670 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37701 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37706 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37714 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37724 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37730 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37739 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37757 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37787 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37810 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37817 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37854 | 7 | — | 0570-back-pause.js |
| resetKeys | 37865 | 5 | — | 0570-back-pause.js |
| resetSheet | 37870 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37895 | 12 | — | 0570-back-pause.js |
| undoReady | 37909 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37913 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37915 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37918 | 7 | — | 0570-back-pause.js |
| resetAll | 37925 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37955 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37964 | 23 | — | 0570-back-pause.js |
| defsOf | 37987 | 1 | — | 0570-back-pause.js |
| namesGone | 37989 | 10 | — | 0570-back-pause.js |
| putBackLater | 38002 | 7 | — | 0570-back-pause.js |
| lostSheet | 38011 | 10 | — | 0570-back-pause.js |
| resetUndo | 38021 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38082 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38091 | 4 | — | 0570-back-pause.js |
| plainObj | 38095 | 1 | — | 0570-back-pause.js |
| keptInner | 38097 | 1 | — | 0570-back-pause.js |
| nameOk | 38099 | 1 | — | 0570-back-pause.js |
| textOk | 38100 | 1 | — | 0570-back-pause.js |
| defVarOk | 38101 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38102 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38105 | 2 | — | 0570-back-pause.js |
| backupValue | 38108 | 57 | — | 0570-back-pause.js |
| backupCheck | 38168 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38217 | 4 | — | 0570-back-pause.js |
| utf8Size | 38242 | 10 | — | 0570-back-pause.js |
| megabytes | 38252 | 1 | — | 0570-back-pause.js |
| groupedInt | 38253 | 1 | — | 0570-back-pause.js |
| backupOver | 38255 | 35 | — | 0570-back-pause.js |
| backupData | 38291 | 24 | — | 0570-back-pause.js |
| backupExport | 38315 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38352 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38366 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38384 | 13 | — | 0570-back-pause.js |
| backupArrived | 38398 | 7 | — | 0570-back-pause.js |
| backupSheet | 38406 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38436 | 1 | — | 0570-back-pause.js |
| defineEach | 38438 | 13 | — | 0570-back-pause.js |
| backupApply | 38451 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38502 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38503 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38536 | 3 | — | 0580-boot.js |
| activeSkin | 38539 | 1 | — | 0580-boot.js |
| skinFace | 38541 | 6 | — | 0580-boot.js |
| openSettingAt | 38548 | 8 | — | 0580-boot.js |
| openThemes | 38557 | 5 | — | 0580-boot.js |
| closeSkinTip | 38567 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38568 | 21 | skinTip | 0580-boot.js |
| tellBars | 38592 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38602 | 7 | — | 0580-boot.js |
| addKeyHint | 38610 | 4 | — | 0580-boot.js |
| syncKeyHints | 38614 | 6 | — | 0580-boot.js |
| fitKeyHints | 38622 | 13 | — | 0580-boot.js |
| applyTheme | 38636 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38667 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38692 | 19 | — | 0580-boot.js |
| chooseLanguage | 38714 | 5 | — | 0580-boot.js |
| langAutoLabel | 38720 | 5 | — | 0580-boot.js |
| langAutoNote | 38725 | 1 | — | 0580-boot.js |
| setLanguage | 38726 | 25 | — | 0580-boot.js |
| boot | 38775 | 29 | — | 0580-boot.js |
| startupMark | 38809 | 8 | — | 0580-boot.js |
| startEngine | 38817 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
