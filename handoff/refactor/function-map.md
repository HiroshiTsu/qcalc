# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,853、ページの関数の一番上の関数 1,774、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24477 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32562 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31573 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25894 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5648 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24221 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33454 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27343 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29376 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14560 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36291 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17923 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26553 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23306 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9568 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20612 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34591 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22299 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21384 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18146 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23098 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12001 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31171 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27715 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18710 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34288 | 146 | tools | 0480-tools-1.js |
| revShells | 17402 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17666 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4977 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15264 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12170 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29613 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11310 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27896 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8684 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28009 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31445 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13312 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38480 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5577 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5577 | 3 | 2 | commit, commitWork |
| skinTip | 38545 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5577 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12659 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13312 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37183 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28798 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36697 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5577 | 2 | 1 | commitWork |
| flashTimer | 5942 | 2 | 1 | flashRecorded |
| iRad | 15670 | 2 | 1 | computeCurveSolid |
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
| displayText | 3931 | 16 | — | 0090-elements-2.js |
| resultOf | 3949 | 1 | — | 0090-elements-2.js |
| shownText | 3950 | 6 | — | 0090-elements-2.js |
| displayResult | 3956 | 6 | — | 0090-elements-2.js |
| copyResultText | 3964 | 5 | — | 0090-elements-2.js |
| latexOf | 3972 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4006 | 20 | — | 0090-elements-2.js |
| ungroupText | 4028 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4034 | 4 | — | 0090-elements-2.js |
| resultText | 4038 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4049 | 40 | — | 0090-elements-2.js |
| supText | 4102 | 1 | — | 0090-elements-2.js |
| topApprox | 4104 | 13 | — | 0090-elements-2.js |
| resultLines | 4118 | 7 | — | 0090-elements-2.js |
| hasUnits | 4126 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4132 | 7 | — | 0090-elements-2.js |
| numberNodes | 4142 | 41 | — | 0090-elements-2.js |
| plainInto | 4184 | 14 | — | 0090-elements-2.js |
| groupText | 4204 | 14 | — | 0090-elements-2.js |
| mathWords | 4222 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4286 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4317 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4354 | 7 | — | 0090-elements-2.js |
| showResult | 4361 | 20 | — | 0090-elements-2.js |
| showReply | 4381 | 1 | — | 0090-elements-2.js |
| fitLines | 4384 | 33 | — | 0090-elements-2.js |
| isMathWord | 4420 | 1 | — | 0090-elements-2.js |
| mathResult | 4423 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4634 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4635 | 6 | — | 0090-elements-2.js |
| argName | 4721 | 8 | — | 0090-elements-2.js |
| argNames | 4729 | 1 | — | 0090-elements-2.js |
| kindText | 4730 | 7 | — | 0090-elements-2.js |
| localMessage | 4739 | 16 | — | 0090-elements-2.js |
| sayable | 4763 | 1 | — | 0090-elements-2.js |
| POLE | 4764 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4765 | 1 | — | 0090-elements-2.js |
| typedCall | 4767 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4771 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4782 | 1 | — | 0100-giac-1.js |
| casKind | 4786 | 4 | — | 0100-giac-1.js |
| lateReply | 4790 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4792 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4805 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4806 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4816 | 7 | — | 0100-giac-1.js |
| casHint | 4824 | 13 | — | 0100-giac-1.js |
| casLoad | 4840 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4844 | 9 | — | 0100-giac-1.js |
| casFailText | 4855 | 1 | — | 0100-giac-1.js |
| casPlain | 4862 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4863 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4868 | 6 | — | 0100-giac-1.js |
| casChecks | 4877 | 1 | — | 0100-giac-1.js |
| casSame | 4878 | 1 | — | 0100-giac-1.js |
| casClose | 4878 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4879 | 1 | — | 0100-giac-1.js |
| casCheck | 4879 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4886 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4916 | 21 | — | 0100-giac-1.js |
| casAngled | 4942 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4948 | 16 | — | 0100-giac-1.js |
| casSigned | 4967 | 9 | — | 0100-giac-1.js |
| casTry | 4977 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5125 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5148 | 64 | — | 0100-giac-1.js |
| whyNone | 5213 | 6 | — | 0100-giac-1.js |
| topArgs | 5220 | 10 | — | 0100-giac-1.js |
| orderNote | 5232 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5235 | 1 | — | 0100-giac-1.js |
| engineForm | 5236 | 1 | — | 0100-giac-1.js |
| exactAgain | 5247 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5258 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5296 | 15 | — | 0100-giac-1.js |
| quantityName | 5311 | 1 | — | 0100-giac-1.js |
| dimText | 5313 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5325 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5335 | 11 | — | 0100-giac-1.js |
| targetOf | 5346 | 18 | — | 0100-giac-1.js |
| dimSum | 5365 | 1 | — | 0100-giac-1.js |
| powersOf | 5366 | 1 | — | 0100-giac-1.js |
| sourceOf | 5368 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5387 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5388 | 1 | — | 0100-giac-1.js |
| otherKind | 5389 | 1 | — | 0100-giac-1.js |
| nearKind | 5392 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5430 | 25 | — | 0100-giac-1.js |
| showPreview | 5463 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5475 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5476 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5477 | 36 | — | 0100-giac-1.js |
| inchHint | 5516 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5530 | 1 | — | 0100-giac-1.js |
| symbolNote | 5533 | 21 | — | 0100-giac-1.js |
| inNote | 5555 | 4 | — | 0100-giac-1.js |
| inchNote | 5559 | 10 | — | 0100-giac-1.js |
| cutMessage | 5570 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5592 | 1 | — | 0100-giac-1.js |
| fieldStep | 5593 | 1 | — | 0100-giac-1.js |
| later | 5594 | 1 | — | 0100-giac-1.js |
| waits | 5595 | 1 | — | 0100-giac-1.js |
| commit | 5616 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5635 | 7 | — | 0100-giac-1.js |
| exactCame | 5645 | 3 | — | 0100-giac-1.js |
| commitWork | 5648 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5934 | 1 | — | 0100-giac-1.js |
| keptStale | 5935 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5939 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5943 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5953 | 12 | — | 0100-giac-1.js |
| keepLine | 5965 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6006 | 20 | — | 0100-giac-1.js |
| releaseKept | 6028 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6060 | 1 | — | 0100-giac-1.js |
| keptCut | 6067 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6118 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6143 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6171 | 16 | — | 0100-giac-1.js |
| definitionMade | 6187 | 27 | — | 0100-giac-1.js |
| setInput | 6214 | 12 | — | 0100-giac-1.js |
| hasAns | 6232 | 1 | — | 0110-giac-2.js |
| ansResolved | 6233 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6254 | 7 | — | 0110-giac-2.js |
| announce | 6286 | 7 | — | 0110-giac-2.js |
| formBoxes | 6319 | 1 | — | 0110-giac-2.js |
| cfRow | 6321 | 1 | — | 0110-giac-2.js |
| cfCol | 6322 | 1 | — | 0110-giac-2.js |
| cfOp | 6323 | 1 | — | 0110-giac-2.js |
| cfBig | 6324 | 1 | — | 0110-giac-2.js |
| cfT | 6325 | 1 | — | 0110-giac-2.js |
| cfLbl | 6326 | 1 | — | 0110-giac-2.js |
| textWidth | 6426 | 1 | — | 0110-giac-2.js |
| cfTeX | 6428 | 1 | — | 0110-giac-2.js |
| renderTeX | 6429 | 4 | — | 0110-giac-2.js |
| scanBox | 6437 | 11 | — | 0110-giac-2.js |
| boxText | 6449 | 5 | — | 0110-giac-2.js |
| asUnknown | 6457 | 5 | — | 0110-giac-2.js |
| formUnknown | 6465 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6467 | 9 | — | 0110-giac-2.js |
| formVar | 6477 | 5 | — | 0110-giac-2.js |
| formValue | 6482 | 10 | — | 0110-giac-2.js |
| eqNames | 6493 | 4 | — | 0110-giac-2.js |
| countEq | 6497 | 1 | — | 0110-giac-2.js |
| formProblems | 6499 | 36 | — | 0110-giac-2.js |
| formMissing | 6536 | 9 | — | 0110-giac-2.js |
| openForm | 6546 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6669 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6731 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6755 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6805 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6809 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6844 | 7 | — | 0110-giac-2.js |
| showCellPos | 6851 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6856 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6885 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6895 | 1 | — | 0110-giac-2.js |
| buildEquations | 6896 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6930 | 2 | — | 0110-giac-2.js |
| removeEquation | 6932 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6943 | 6 | — | 0110-giac-2.js |
| eqSide | 6950 | 5 | — | 0110-giac-2.js |
| solveExpr | 6955 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6969 | 4 | — | 0110-giac-2.js |
| closeForm | 6973 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6985 | 4 | — | 0110-giac-2.js |
| focusBox | 6992 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7001 | 11 | — | 0110-giac-2.js |
| formEnter | 7015 | 17 | — | 0110-giac-2.js |
| formChanged | 7032 | 68 | — | 0110-giac-2.js |
| revealResult | 7104 | 14 | — | 0110-giac-2.js |
| formInsert | 7119 | 17 | — | 0110-giac-2.js |
| formCalculate | 7136 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7169 | 8 | — | 0110-giac-2.js |
| formRestore | 7177 | 8 | — | 0110-giac-2.js |
| formRemember | 7186 | 19 | — | 0110-giac-2.js |
| keepDraft | 7208 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7213 | 5 | — | 0110-giac-2.js |
| formStep | 7219 | 14 | — | 0110-giac-2.js |
| formClear | 7233 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7244 | 23 | — | 0110-giac-2.js |
| matrixCells | 7268 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7278 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7291 | 8 | — | 0110-giac-2.js |
| tableIn | 7308 | 18 | — | 0110-giac-2.js |
| splitRow | 7326 | 1 | — | 0110-giac-2.js |
| pasteValue | 7333 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7341 | 10 | — | 0110-giac-2.js |
| pastedValues | 7352 | 7 | — | 0110-giac-2.js |
| pastedCells | 7360 | 8 | — | 0110-giac-2.js |
| pasteText | 7370 | 6 | — | 0110-giac-2.js |
| clipApi | 7379 | 1 | — | 0110-giac-2.js |
| clipShow | 7382 | 4 | — | 0110-giac-2.js |
| clipLook | 7386 | 8 | — | 0110-giac-2.js |
| clipPaste | 7394 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7407 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7476 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7485 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7514 | 27 | — | 0110-giac-2.js |
| parseBlock | 7542 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7556 | 21 | — | 0110-giac-2.js |
| formPaste | 7577 | 28 | — | 0110-giac-2.js |
| splitTop | 7607 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7618 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7661 | 9 | — | 0110-giac-2.js |
| hasX | 7676 | 1 | — | 0110-giac-2.js |
| r6 | 7677 | 1 | — | 0110-giac-2.js |
| eqVars | 7678 | 4 | — | 0110-giac-2.js |
| formGraphable | 7682 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7702 | 12 | — | 0110-giac-2.js |
| around | 7714 | 1 | — | 0110-giac-2.js |
| pairText | 7715 | 1 | — | 0110-giac-2.js |
| formGraph | 7716 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7800 | 11 | — | 0120-giac-3.js |
| plotSystem | 7812 | 15 | — | 0120-giac-3.js |
| matrixRows | 7838 | 15 | — | 0120-giac-3.js |
| graphRoute | 7853 | 39 | — | 0120-giac-3.js |
| graphOf | 7892 | 23 | — | 0120-giac-3.js |
| graphLabel | 7916 | 2 | — | 0120-giac-3.js |
| plottable | 7923 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7932 | 1 | — | 0120-giac-3.js |
| beforeClose | 7934 | 4 | — | 0120-giac-3.js |
| selectBox | 7940 | 17 | — | 0120-giac-3.js |
| firstPart | 7959 | 1 | — | 0120-giac-3.js |
| referenceParts | 7973 | 1 | — | 0120-giac-3.js |
| referenceText | 7974 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7975 | 1 | — | 0120-giac-3.js |
| lineRefs | 7977 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7978 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8005 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8027 | 1 | — | 0120-giac-3.js |
| refsPut | 8029 | 22 | — | 0120-giac-3.js |
| putAns | 8055 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8066 | 1 | — | 0120-giac-3.js |
| isOwnName | 8077 | 1 | — | 0120-giac-3.js |
| ansApart | 8078 | 1 | — | 0120-giac-3.js |
| ansFixed | 8079 | 12 | — | 0120-giac-3.js |
| ansNot | 8091 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8105 | 1 | — | 0120-giac-3.js |
| hasConstant | 8138 | 4 | — | 0120-giac-3.js |
| rowValue | 8143 | 9 | — | 0120-giac-3.js |
| insertText | 8156 | 1 | — | 0120-giac-3.js |
| wrapValue | 8157 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8160 | 7 | — | 0120-giac-3.js |
| roundHowText | 8168 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8174 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8180 | 1 | — | 0120-giac-3.js |
| sureZeros | 8185 | 5 | — | 0120-giac-3.js |
| farFrom | 8191 | 8 | — | 0120-giac-3.js |
| halfUlp | 8200 | 1 | — | 0120-giac-3.js |
| keptValue | 8208 | 10 | — | 0120-giac-3.js |
| applyUnc | 8220 | 1 | — | 0120-giac-3.js |
| settlePM | 8225 | 1 | — | 0120-giac-3.js |
| settleUnc | 8230 | 23 | — | 0120-giac-3.js |
| pmRight | 8270 | 1 | — | 0120-giac-3.js |
| lossKind | 8271 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8286 | 1 | — | 0120-giac-3.js |
| lossFound | 8290 | 18 | — | 0120-giac-3.js |
| settleLoss | 8310 | 35 | — | 0120-giac-3.js |
| lossPreview | 8347 | 6 | — | 0120-giac-3.js |
| decParts | 8355 | 1 | — | 0120-giac-3.js |
| sigDigits | 8357 | 1 | — | 0120-giac-3.js |
| roundSig | 8359 | 1 | — | 0120-giac-3.js |
| decAgree | 8361 | 1 | — | 0120-giac-3.js |
| curPrecision | 8363 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8367 | 1 | — | 0120-giac-3.js |
| ansBack | 8383 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8401 | 1 | — | 0120-giac-3.js |
| bigGet | 8407 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8410 | 1 | — | 0120-giac-3.js |
| bigTried | 8411 | 1 | — | 0120-giac-3.js |
| hpGet | 8412 | 1 | — | 0120-giac-3.js |
| selUnc | 8416 | 5 | — | 0120-giac-3.js |
| lineUsable | 8422 | 1 | — | 0120-giac-3.js |
| refApprox | 8424 | 7 | — | 0120-giac-3.js |
| refineRefs | 8435 | 36 | — | 0120-giac-3.js |
| askExact | 8479 | 6 | — | 0120-giac-3.js |
| askValue | 8485 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8494 | 12 | — | 0120-giac-3.js |
| knowSure | 8508 | 26 | — | 0120-giac-3.js |
| sureRefs | 8535 | 6 | — | 0120-giac-3.js |
| lineAgain | 8546 | 1 | — | 0120-giac-3.js |
| ungrouped | 8547 | 1 | — | 0120-giac-3.js |
| bigExact | 8548 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8589 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8601 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8607 | 4 | — | 0120-giac-3.js |
| insertResult | 8612 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8651 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8660 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8662 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8668 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8669 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8677 | 1 | — | 0120-giac-3.js |
| renderHistory | 8685 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8724 | 4 | — | 0120-giac-3.js |
| drawOlder | 8728 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8743 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8747 | 12 | — | 0120-giac-3.js |
| historyItem | 8760 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8823 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8849 | 16 | — | 0120-giac-3.js |
| oneItems | 8872 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8873 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8874 | 11 | — | 0120-giac-3.js |
| oneLines | 8885 | 14 | — | 0120-giac-3.js |
| edgeFade | 8901 | 6 | — | 0120-giac-3.js |
| fadeSel | 8911 | 1 | — | 0120-giac-3.js |
| fadesIn | 8912 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8925 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8937 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8968 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9020 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9021 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9029 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9064 | 1 | — | 0120-giac-3.js |
| historyMenu | 9065 | 93 | — | 0120-giac-3.js |
| functionOfX | 9161 | 8 | — | 0120-giac-3.js |
| outerParens | 9170 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9189 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9248 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9258 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9268 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9281 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9286 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9298 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9300 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9313 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9316 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9336 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9342 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9343 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9350 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9380 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9381 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9385 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9403 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9521 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9568 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9759 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9821 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9856 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9877 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10991 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11005 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11008 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11014 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11015 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11032 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11036 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11037 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11049 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11059 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11121 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11161 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11294 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11336 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11343 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11344 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11356 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11357 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11358 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11359 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11365 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11391 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11405 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11412 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11428 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11496 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11538 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11547 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11556 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11565 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11575 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11591 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11599 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11605 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11621 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11626 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11638 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11639 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11641 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11644 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11650 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11663 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11664 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11666 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11673 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11691 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11702 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11707 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11721 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11737 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11744 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11752 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11753 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11802 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11804 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11851 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11869 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11877 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11898 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11899 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11912 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11928 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11962 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11976 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11983 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11984 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11996 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12001 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12162 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12172 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12190 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12199 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12220 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12226 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12247 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12253 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12263 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12278 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12310 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12315 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12354 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12384 | 4 | — | 0150-a-line-of-the.js |
| layers | 12388 | 17 | — | 0150-a-line-of-the.js |
| panel | 12407 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12452 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12527 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12535 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12552 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12603 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12633 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12660 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12665 | 14 | — | 0160-examples.js |
| runStarter | 12679 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12689 | 1 | — | 0160-examples.js |
| useExample | 12831 | 4 | — | 0160-examples.js |
| openExamples | 12835 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12871 | 8 | — | 0170-catalogs.js |
| readCatalog | 12879 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12933 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12941 | 7 | — | 0170-catalogs.js |
| catName | 12989 | 1 | — | 0170-catalogs.js |
| openCatalog | 13151 | 68 | — | 0170-catalogs.js |
| localName | 13224 | 8 | — | 0170-catalogs.js |
| catalogRow | 13232 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13272 | 6 | — | 0170-catalogs.js |
| argSep | 13280 | 1 | — | 0170-catalogs.js |
| syntaxText | 13281 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13292 | 4 | — | 0170-catalogs.js |
| useItem | 13296 | 5 | — | 0170-catalogs.js |
| unitText | 13339 | 5 | — | 0170-catalogs.js |
| loadSugData | 13344 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13351 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13379 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13395 | 15 | — | 0170-catalogs.js |
| unitsIn | 13412 | 14 | — | 0170-catalogs.js |
| unitNote | 13426 | 1 | — | 0170-catalogs.js |
| conversionChips | 13454 | 13 | — | 0170-catalogs.js |
| nameChips | 13469 | 40 | — | 0170-catalogs.js |
| unitCategory | 13510 | 4 | — | 0170-catalogs.js |
| showSuggest | 13514 | 11 | — | 0170-catalogs.js |
| applySuggest | 13526 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13553 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13595 | 62 | — | 0170-catalogs.js |
| argContext | 13663 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13681 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13718 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13750 | 1 | — | 0180-plot.js |
| topParts | 13752 | 12 | — | 0180-plot.js |
| topEquals | 13765 | 9 | — | 0180-plot.js |
| polarText | 13775 | 1 | — | 0180-plot.js |
| lineItems | 13777 | 28 | — | 0180-plot.js |
| equal2dKey | 13809 | 1 | — | 0180-plot.js |
| equal2dFor | 13810 | 9 | — | 0180-plot.js |
| plotItems | 13819 | 7 | — | 0180-plot.js |
| itemDefines | 13829 | 1 | — | 0180-plot.js |
| boxKind | 13844 | 1 | — | 0180-plot.js |
| tRange | 13846 | 1 | — | 0180-plot.js |
| sampleCurve | 13848 | 28 | — | 0180-plot.js |
| marchCells | 13878 | 48 | — | 0180-plot.js |
| gridAxis | 13926 | 1 | — | 0180-plot.js |
| computeImplicit | 13928 | 50 | — | 0180-plot.js |
| implicitWindow | 13979 | 8 | — | 0180-plot.js |
| shownExpr | 13990 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14002 | 1 | — | 0190-sliders.js |
| fkLetters | 14005 | 4 | — | 0190-sliders.js |
| sliderLetters | 14009 | 10 | — | 0190-sliders.js |
| withSliders | 14020 | 4 | — | 0190-sliders.js |
| sliderOf | 14027 | 9 | — | 0190-sliders.js |
| sliderSet | 14036 | 5 | — | 0190-sliders.js |
| sliderValues | 14041 | 5 | — | 0190-sliders.js |
| sliderShown | 14046 | 1 | — | 0190-sliders.js |
| sliderBox | 14049 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14177 | 22 | — | 0190-sliders.js |
| sliderGif | 14201 | 39 | — | 0190-sliders.js |
| frameWithBand | 14241 | 12 | — | 0190-sliders.js |
| closedCurve | 14255 | 6 | — | 0190-sliders.js |
| selfCrossings | 14267 | 35 | — | 0190-sliders.js |
| crossesItself | 14302 | 40 | — | 0190-sliders.js |
| polarCover | 14351 | 42 | — | 0190-sliders.js |
| overlapShare | 14393 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14433 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14464 | 1 | — | 0190-sliders.js |
| curveValue | 14465 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14486 | 23 | — | 0190-sliders.js |
| computeCurves | 14509 | 12 | — | 0190-sliders.js |
| curvesBox | 14522 | 8 | — | 0190-sliders.js |
| drawCurves | 14530 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14550 | 10 | — | 0190-sliders.js |
| openPlot | 14560 | 213 | — | 0190-sliders.js |
| openPlotWith | 14781 | 30 | — | 0190-sliders.js |
| askEngine | 14816 | 4 | — | 0190-sliders.js |
| askNumber | 14825 | 4 | — | 0190-sliders.js |
| askText | 14831 | 1 | — | 0190-sliders.js |
| withoutC | 14835 | 8 | — | 0190-sliders.js |
| applyPending | 14844 | 45 | — | 0190-sliders.js |
| compute | 14889 | 98 | — | 0190-sliders.js |
| autoView | 14987 | 50 | — | 0190-sliders.js |
| ctlRoom | 15038 | 4 | — | 0190-sliders.js |
| withoutRoom | 15043 | 5 | — | 0190-sliders.js |
| gifRoom | 15049 | 5 | — | 0190-sliders.js |
| niceStep | 15054 | 6 | — | 0190-sliders.js |
| fmt | 15061 | 7 | — | 0190-sliders.js |
| gridValues | 15070 | 8 | — | 0190-sliders.js |
| viewOk | 15079 | 4 | — | 0190-sliders.js |
| draw | 15083 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15194 | 27 | — | 0190-sliders.js |
| shortValue | 15223 | 10 | — | 0190-sliders.js |
| zoom | 15233 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15264 | 134 | — | 0190-sliders.js |
| showPoint | 15398 | 22 | — | 0190-sliders.js |
| setItems | 15421 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15453 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15501 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15502 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15507 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15523 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15527 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15528 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15543 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15572 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15582 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15607 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15668 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15680 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15691 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15702 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15712 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15738 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15756 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15780 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15792 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15801 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15806 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15814 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15834 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15857 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15865 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15867 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15881 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15907 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15909 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15915 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15930 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15938 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15940 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15960 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15983 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15989 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15996 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16018 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16049 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16055 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16065 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16097 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16117 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16119 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16129 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16147 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16155 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16162 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16179 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16191 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16204 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16206 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16211 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16217 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16218 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16220 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16221 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16228 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16238 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16246 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16298 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16303 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16311 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16326 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16358 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16427 | 65 | — | 0230-area.js |
| syncAreaBox | 16493 | 8 | — | 0230-area.js |
| setAreaOpen | 16503 | 11 | — | 0230-area.js |
| revToggled | 16516 | 11 | — | 0230-area.js |
| revFailed | 16535 | 6 | — | 0230-area.js |
| revLit | 16541 | 1 | — | 0230-area.js |
| revTo3d | 16542 | 25 | — | 0230-area.js |
| revHint | 16569 | 13 | — | 0230-area.js |
| revReady | 16584 | 7 | — | 0230-area.js |
| buildShapes | 16595 | 27 | — | 0230-area.js |
| buildShapes2d | 16622 | 1 | — | 0230-area.js |
| drawShape2d | 16625 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16637 | 23 | — | 0230-area.js |
| areaG | 16660 | 1 | — | 0230-area.js |
| areaTyped | 16664 | 1 | — | 0230-area.js |
| areaPairChanged | 16665 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16737 | 16 | — | 0230-area.js |
| findCrossings | 16757 | 44 | — | 0230-area.js |
| crossingsOver | 16804 | 12 | — | 0230-area.js |
| niceNumber | 16818 | 14 | — | 0230-area.js |
| short | 16832 | 1 | — | 0230-area.js |
| splitRoots | 16834 | 8 | — | 0230-area.js |
| computeArea | 16845 | 12 | — | 0230-area.js |
| areaNotDrawn | 16858 | 10 | — | 0230-area.js |
| areaKey | 16869 | 4 | — | 0230-area.js |
| showAreaMode | 16873 | 7 | — | 0230-area.js |
| setAreaMode | 16880 | 11 | — | 0230-area.js |
| revealArea | 16892 | 9 | — | 0230-area.js |
| computeAreaOnly | 16902 | 95 | — | 0230-area.js |
| seriesY | 16999 | 11 | — | 0230-area.js |
| drawArea | 17010 | 88 | — | 0230-area.js |
| fmtK | 17099 | 5 | — | 0230-area.js |
| revState | 17105 | 4 | — | 0230-area.js |
| revUndoable | 17109 | 12 | — | 0230-area.js |
| revRestore | 17121 | 7 | — | 0230-area.js |
| revOpen | 17129 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17148 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17149 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17151 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17156 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17168 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17171 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17184 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17199 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17248 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17255 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17262 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17273 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17296 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17317 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17331 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17341 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17345 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17400 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17402 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17548 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17575 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17666 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17812 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17844 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17857 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17873 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17874 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17876 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17888 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17901 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17908 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17912 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17923 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18129 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18146 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18312 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18330 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18333 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18357 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18377 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18384 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18409 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18422 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18488 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18601 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18636 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18649 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18679 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18701 | 1 | — | 0260-volume.js |
| shapeTo3d | 18703 | 7 | — | 0260-volume.js |
| buildVolume3d | 18710 | 146 | — | 0260-volume.js |
| volumeAuto | 18858 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18870 | 7 | — | 0260-volume.js |
| drawSphere | 18879 | 26 | — | 0260-volume.js |
| clearVolume | 18906 | 8 | — | 0260-volume.js |
| setVolumeShade | 18916 | 15 | — | 0260-volume.js |
| solidNow | 18939 | 7 | — | 0260-volume.js |
| showSolidValues | 18946 | 17 | — | 0260-volume.js |
| solidRefresh | 18964 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18969 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18976 | 30 | — | 0260-volume.js |
| volumeSetup | 19007 | 10 | — | 0260-volume.js |
| realRegion | 19027 | 10 | — | 0260-volume.js |
| findRealRegion | 19037 | 58 | — | 0260-volume.js |
| signChanges | 19096 | 9 | — | 0260-volume.js |
| polar | 19105 | 1 | — | 0260-volume.js |
| regionExpr | 19108 | 6 | — | 0260-volume.js |
| regionNumeric | 19116 | 10 | — | 0260-volume.js |
| regionDigits | 19127 | 1 | — | 0260-volume.js |
| regionExact | 19133 | 1 | — | 0260-volume.js |
| regionIntegral | 19136 | 8 | — | 0260-volume.js |
| aboutValue | 19145 | 1 | — | 0260-volume.js |
| computeVolume | 19148 | 32 | — | 0260-volume.js |
| encOffer | 19183 | 9 | — | 0260-volume.js |
| computeSurface | 19194 | 71 | — | 0260-volume.js |
| encD | 19288 | 1 | — | 0260-volume.js |
| encGrid | 19290 | 5 | — | 0260-volume.js |
| encParts | 19296 | 22 | — | 0260-volume.js |
| encEdge | 19320 | 14 | — | 0260-volume.js |
| nearSimples | 19335 | 12 | — | 0260-volume.js |
| nearSimple | 19347 | 1 | — | 0260-volume.js |
| shiftSq | 19349 | 1 | — | 0260-volume.js |
| encValues | 19351 | 1 | — | 0260-volume.js |
| encRound | 19353 | 39 | — | 0260-volume.js |
| encRect | 19394 | 33 | — | 0260-volume.js |
| encSum | 19429 | 28 | — | 0260-volume.js |
| encNumeric | 19459 | 6 | — | 0260-volume.js |
| encText | 19466 | 12 | — | 0260-volume.js |
| encExpr | 19480 | 13 | — | 0260-volume.js |
| encIntegral | 19495 | 20 | — | 0260-volume.js |
| encRegion | 19518 | 34 | — | 0260-volume.js |
| computeEnclosed | 19553 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19643 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19644 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19657 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19669 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19690 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19692 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19792 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19865 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19882 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19882 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19884 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19892 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19907 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19915 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19921 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19956 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19966 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19978 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20062 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20068 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20077 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20156 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20158 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20167 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20192 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20223 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20289 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20309 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20322 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20333 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20334 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20340 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20398 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20399 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20399 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20400 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20401 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20402 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20403 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20440 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20454 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20455 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20461 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20485 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20494 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20529 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20536 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20539 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20546 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20564 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20571 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20599 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20606 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20611 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20612 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20802 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20815 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20865 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20873 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20889 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20923 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20941 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20942 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20949 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20955 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20967 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20972 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20987 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21006 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21027 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21077 | 10 | — | 0290-3d-plot-1.js |
| labText | 21088 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21091 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21092 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21103 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21118 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21123 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21142 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21157 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21186 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21188 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21190 | 1 | — | 0290-3d-plot-1.js |
| digits | 21192 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21202 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21206 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21213 | 29 | — | 0290-3d-plot-1.js |
| digText | 21243 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21252 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21254 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21256 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21260 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21272 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21352 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21361 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21377 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21384 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21557 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21584 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21613 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21634 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21646 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21659 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21672 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21730 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21733 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21762 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21840 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21871 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21912 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21957 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21964 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21970 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21979 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21984 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21990 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21991 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21992 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21996 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21997 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21998 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22006 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22058 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22082 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22139 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22169 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22202 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22226 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22233 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22292 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22299 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22510 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22529 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22572 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22575 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22576 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22578 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22582 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22588 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22703 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22752 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22772 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22907 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22920 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22977 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23098 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23263 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23306 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23507 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23528 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23530 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23541 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23560 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23591 | 1 | — | 0310-3d-plot-3.js |
| pp | 23593 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23596 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23603 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23613 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23620 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23658 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23698 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23706 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23713 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23743 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23745 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23752 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23769 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23783 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23858 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23973 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24043 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24072 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24125 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24150 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24209 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24221 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24473 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24477 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25264 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25277 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25298 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25329 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25549 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25550 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25552 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25561 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25562 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25564 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25567 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25568 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25574 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25585 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25586 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25599 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25632 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25646 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25666 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25689 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25713 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25733 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25750 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25755 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25761 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25775 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25776 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25793 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25819 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25830 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25854 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25867 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25894 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26437 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26443 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26445 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26464 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26522 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26526 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26532 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26540 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26553 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26758 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26820 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26823 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26826 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26827 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26828 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26854 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26861 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26873 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26882 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26902 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26925 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26931 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26935 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26954 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26992 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27036 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27070 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27072 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27073 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27079 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27081 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27093 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27106 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27118 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27129 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27148 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27161 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27183 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27190 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27202 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27207 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27252 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27280 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27295 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27343 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27566 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27591 | 14 | — | 0380-user-definitions.js |
| noteNames | 27606 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27625 | 8 | — | 0380-user-definitions.js |
| noArgument | 27634 | 1 | — | 0380-user-definitions.js |
| savedForm | 27636 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27641 | 30 | — | 0380-user-definitions.js |
| renameDef | 27675 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27686 | 5 | — | 0380-user-definitions.js |
| defsNow | 27692 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27698 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27714 | 1 | — | 0380-user-definitions.js |
| openDefs | 27715 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27870 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27878 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27897 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27925 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27935 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27936 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27945 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27956 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27966 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28010 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28031 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28043 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28056 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28069 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28070 | 28 | — | 0400-history-search-selection.js |
| selKey | 28103 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28104 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28128 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28153 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28161 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28190 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28198 | 12 | — | 0400-history-search-selection.js |
| selMore | 28210 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28283 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28288 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28300 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28301 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28317 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28326 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28356 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28370 | 7 | — | 0410-memory-keys.js |
| showMemory | 28377 | 10 | — | 0410-memory-keys.js |
| memOp | 28393 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28412 | 1 | — | 0410-memory-keys.js |
| memRecall | 28421 | 3 | — | 0410-memory-keys.js |
| memAdd | 28426 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28496 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28502 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28519 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28524 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28541 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28551 | 5 | — | 0420-what-is-new.js |
| CARDS | 28558 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28566 | 5 | — | 0420-what-is-new.js |
| closeNews | 28573 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28574 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28618 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28641 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28642 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28645 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28656 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28658 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28687 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28697 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28702 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28711 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28761 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28763 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28779 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28789 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28799 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28807 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28809 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28830 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28852 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28870 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28879 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28896 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28899 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28905 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28914 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28924 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28935 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28960 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28964 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28971 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28992 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28993 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29007 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29013 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29019 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29034 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29138 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29145 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29173 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29179 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29188 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29195 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29202 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29204 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29210 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29215 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29220 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29221 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29222 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29231 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29236 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29247 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29254 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29278 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29281 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29298 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29329 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29336 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29339 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29342 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29346 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29357 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29376 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29598 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29616 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29618 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29626 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29630 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29637 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29646 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29653 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29660 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29688 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29689 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29693 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29705 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29719 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29781 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29814 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29901 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29914 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29951 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29953 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29955 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29958 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29965 | 1 | — | 0440-everyday-calculations.js |
| grown | 29968 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29970 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30049 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30051 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30090 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30097 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30099 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30100 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30102 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30102 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30106 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30113 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30113 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30115 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30116 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30117 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30119 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30121 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30134 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30138 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30139 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30143 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30202 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30212 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30222 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30320 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30394 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30443 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30520 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30564 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30574 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30634 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30643 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30663 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30664 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30665 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30671 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30717 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30736 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30742 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30748 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30795 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30811 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30813 | 5 | — | 0460-statistics-1.js |
| statNum | 30819 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30834 | 5 | — | 0460-statistics-1.js |
| statVal | 30843 | 4 | — | 0460-statistics-1.js |
| statPlain | 30855 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30866 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30878 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30890 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30903 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30910 | 4 | — | 0460-statistics-1.js |
| statMedian | 30920 | 1 | — | 0460-statistics-1.js |
| statSum | 30924 | 5 | — | 0460-statistics-1.js |
| statOne | 30930 | 17 | — | 0460-statistics-1.js |
| allSame | 30950 | 1 | — | 0460-statistics-1.js |
| statLine | 30953 | 17 | — | 0460-statistics-1.js |
| statR2 | 30972 | 10 | — | 0460-statistics-1.js |
| statModels | 30983 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31103 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31117 | 1 | — | 0460-statistics-1.js |
| notePut | 31118 | 1 | — | 0460-statistics-1.js |
| noteSum | 31119 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31120 | 21 | — | 0460-statistics-1.js |
| slipKey | 31169 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31171 | 155 | — | 0460-statistics-1.js |
| importDecode | 31341 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31359 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31380 | 7 | — | 0460-statistics-1.js |
| importParse | 31388 | 33 | — | 0460-statistics-1.js |
| importFailText | 31421 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31432 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31447 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31523 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31547 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31553 | 2 | — | 0460-statistics-1.js |
| noteWord | 31557 | 1 | — | 0460-statistics-1.js |
| noteUses | 31559 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31573 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32267 | 9 | — | 0470-statistics-2.js |
| DISTS | 32277 | 7 | — | 0470-statistics-2.js |
| distCheck | 32286 | 7 | — | 0470-statistics-2.js |
| distPdf | 32294 | 14 | — | 0470-statistics-2.js |
| distMoments | 32329 | 7 | — | 0470-statistics-2.js |
| distRange | 32336 | 8 | — | 0470-statistics-2.js |
| distExpr | 32350 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32367 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32410 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32438 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32454 | 8 | — | 0470-statistics-2.js |
| tickNum | 32462 | 1 | — | 0470-statistics-2.js |
| binStep | 32466 | 10 | — | 0470-statistics-2.js |
| statPoly | 32477 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32498 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32500 | 1 | — | 0470-statistics-2.js |
| statsNow | 32506 | 1 | — | 0470-statistics-2.js |
| statsWith | 32513 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32525 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32548 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32562 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33312 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33316 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33317 | 1 | — | 0470-statistics-2.js |
| unitKind | 33328 | 1 | — | 0470-statistics-2.js |
| convUnits | 33331 | 1 | — | 0470-statistics-2.js |
| unitShort | 33333 | 1 | — | 0470-statistics-2.js |
| unitName | 33335 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33337 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33338 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33340 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33342 | 4 | — | 0470-statistics-2.js |
| plainText | 33352 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33354 | 6 | — | 0470-statistics-2.js |
| currencySign | 33361 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33366 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33368 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33371 | 1 | — | 0470-statistics-2.js |
| unitParts | 33373 | 12 | — | 0470-statistics-2.js |
| unitFind | 33386 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33400 | 33 | — | 0470-statistics-2.js |
| openConverter | 33435 | 5 | — | 0470-statistics-2.js |
| convertPane | 33447 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33454 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33907 | 1 | — | 0480-tools-1.js |
| toolMatches | 33908 | 6 | — | 0480-tools-1.js |
| toolTexts | 33919 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33932 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33941 | 4 | — | 0480-tools-1.js |
| toolMoment | 33950 | 1 | — | 0480-tools-1.js |
| toolCopy | 33951 | 1 | — | 0480-tools-1.js |
| toolKeep | 33952 | 1 | — | 0480-tools-1.js |
| toolMemo | 33954 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33955 | 1 | — | 0480-tools-1.js |
| itApi | 33956 | 8 | — | 0480-tools-1.js |
| loadCAD | 33965 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33971 | 4 | — | 0480-tools-1.js |
| cadApi | 33975 | 12 | — | 0480-tools-1.js |
| openCAD | 33987 | 4 | — | 0480-tools-1.js |
| pickCad | 33993 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34018 | 8 | — | 0480-tools-1.js |
| cadArrived | 34026 | 26 | — | 0480-tools-1.js |
| loadAR | 34053 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34056 | 4 | — | 0480-tools-1.js |
| arApi | 34062 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34069 | 3 | — | 0480-tools-1.js |
| loadTech | 34075 | 4 | — | 0480-tools-1.js |
| jsonOf | 34079 | 1 | — | 0480-tools-1.js |
| techApi | 34080 | 23 | — | 0480-tools-1.js |
| openTech | 34103 | 3 | — | 0480-tools-1.js |
| openToolLine | 34107 | 1 | — | 0480-tools-1.js |
| itKindOf | 34112 | 17 | — | 0480-tools-1.js |
| itWork | 34129 | 4 | — | 0480-tools-1.js |
| itPreview | 34134 | 8 | — | 0480-tools-1.js |
| itCommit | 34143 | 13 | — | 0480-tools-1.js |
| updateItBand | 34159 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34175 | 3 | — | 0480-tools-1.js |
| useTool | 34178 | 11 | — | 0480-tools-1.js |
| toolRow | 34189 | 5 | — | 0480-tools-1.js |
| openTools | 34194 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34260 | 2 | — | 0480-tools-1.js |
| PV | 34263 | 23 | — | 0480-tools-1.js |
| PHYS | 34288 | 146 | — | 0480-tools-1.js |
| sigDigits | 34435 | 8 | — | 0480-tools-1.js |
| sigRound | 34447 | 16 | — | 0480-tools-1.js |
| unitShow | 34464 | 1 | — | 0480-tools-1.js |
| supNum | 34465 | 1 | — | 0480-tools-1.js |
| unitDim | 34468 | 8 | — | 0480-tools-1.js |
| closedExpr | 34479 | 1 | — | 0480-tools-1.js |
| physValue | 34480 | 16 | — | 0480-tools-1.js |
| physParse | 34497 | 6 | — | 0480-tools-1.js |
| physAsk | 34516 | 1 | — | 0480-tools-1.js |
| physGate | 34518 | 21 | — | 0480-tools-1.js |
| physSolve | 34539 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34591 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34788 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34789 | 1 | — | 0480-tools-1.js |
| prRng | 34792 | 5 | — | 0480-tools-1.js |
| prGcd | 34797 | 1 | — | 0480-tools-1.js |
| prQ | 34798 | 1 | — | 0480-tools-1.js |
| prQtext | 34799 | 1 | — | 0480-tools-1.js |
| prPoly | 34802 | 9 | — | 0480-tools-1.js |
| prMake | 34812 | 75 | — | 0480-tools-1.js |
| prSteps | 34888 | 1 | — | 0480-tools-1.js |
| prAsk | 34889 | 6 | — | 0480-tools-1.js |
| prAnswer | 34896 | 8 | — | 0480-tools-1.js |
| prParts | 34905 | 7 | — | 0480-tools-1.js |
| prJudge | 34913 | 23 | — | 0480-tools-1.js |
| prHint | 34937 | 11 | — | 0480-tools-1.js |
| prRedo | 34948 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34949 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34950 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34954 | 2 | — | 0480-tools-1.js |
| prIsIT | 34956 | 1 | — | 0480-tools-1.js |
| prSub | 34957 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34958 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34959 | 76 | — | 0480-tools-1.js |
| prAskIT | 35035 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35061 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35073 | 18 | — | 0480-tools-1.js |
| prHintIT | 35092 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35120 | 32 | — | 0480-tools-1.js |
| itGoName | 35268 | 6 | — | 0490-tools-2.js |
| itGo | 35274 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35279 | 23 | — | 0490-tools-2.js |
| openITIndex | 35302 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35316 | 13 | — | 0490-tools-2.js |
| prPrint | 35329 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35339 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35449 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35533 | 1 | — | 0490-tools-2.js |
| cardOf | 35542 | 1 | — | 0490-tools-2.js |
| levelName | 35543 | 1 | — | 0490-tools-2.js |
| openLearn | 35544 | 30 | — | 0490-tools-2.js |
| cardGraph | 35575 | 37 | — | 0490-tools-2.js |
| cardExample | 35616 | 18 | — | 0490-tools-2.js |
| cardSection | 35634 | 1 | — | 0490-tools-2.js |
| symLearned | 35651 | 1 | — | 0490-tools-2.js |
| symDictInto | 35652 | 25 | — | 0490-tools-2.js |
| symExample | 35681 | 7 | — | 0490-tools-2.js |
| symSlider | 35689 | 28 | — | 0490-tools-2.js |
| openSymCard | 35718 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35745 | 33 | — | 0490-tools-2.js |
| openCard | 35779 | 34 | — | 0490-tools-2.js |
| autoArgs | 35814 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35815 | 27 | — | 0490-tools-2.js |
| keyWhere | 35846 | 8 | — | 0490-tools-2.js |
| howShown | 35854 | 1 | — | 0490-tools-2.js |
| howGo | 35855 | 1 | — | 0490-tools-2.js |
| howRow | 35856 | 9 | — | 0490-tools-2.js |
| cardForLine | 35866 | 24 | — | 0490-tools-2.js |
| cardKeys | 35891 | 1 | — | 0490-tools-2.js |
| cardHow | 35896 | 7 | — | 0490-tools-2.js |
| lsE | 35904 | 1 | — | 0490-tools-2.js |
| lsS | 35905 | 1 | — | 0490-tools-2.js |
| ownText | 35907 | 1 | — | 0490-tools-2.js |
| lessonFill | 35918 | 10 | — | 0490-tools-2.js |
| prHow | 35930 | 1 | — | 0490-tools-2.js |
| unitSheet | 35933 | 10 | — | 0490-tools-2.js |
| newestLine | 35946 | 1 | — | 0490-tools-2.js |
| openToolId | 35947 | 1 | — | 0490-tools-2.js |
| open3dTry | 35948 | 7 | — | 0490-tools-2.js |
| needLine | 35955 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35956 | 36 | — | 0490-tools-2.js |
| openAppCard | 35992 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36011 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36016 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36024 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36036 | 8 | — | 0500-lists.js |
| openLists | 36044 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36068 | 2 | — | 0510-result-actions.js |
| copyActs | 36070 | 1 | — | 0510-result-actions.js |
| valueSheet | 36071 | 6 | — | 0510-result-actions.js |
| resultSheet | 36085 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36098 | 7 | — | 0510-result-actions.js |
| keepResult | 36113 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36291 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36499 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36542 | 1 | — | 0520-settings.js |
| updateChips | 36543 | 12 | — | 0520-settings.js |
| fitBar | 36563 | 6 | — | 0520-settings.js |
| fitEntry | 36588 | 27 | — | 0520-settings.js |
| fieldInSight | 36617 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36627 | 10 | — | 0520-settings.js |
| precisionOther | 36638 | 6 | — | 0520-settings.js |
| cycle | 36644 | 7 | — | 0520-settings.js |
| quickNow | 36655 | 1 | — | 0520-settings.js |
| quickSheet | 36656 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36678 | 6 | — | 0520-settings.js |
| saveSettings | 36689 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36707 | 5 | — | 0530-about.js |
| shareApp | 36713 | 6 | — | 0530-about.js |
| sendFeedback | 36721 | 9 | — | 0530-about.js |
| openAbout | 36730 | 51 | — | 0530-about.js |
| loadLicenses | 36782 | 10 | — | 0530-about.js |
| openLicenses | 36792 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36821 | 1 | — | 0540-pro.js |
| proPrompt | 36827 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36864 | 5 | — | 0540-pro.js |
| openTerms | 36872 | 1 | — | 0540-pro.js |
| cautionLine | 36878 | 4 | — | 0540-pro.js |
| joinSentences | 36883 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36888 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36900 | 1 | — | 0540-pro.js |
| PRO_LINE | 36902 | 24 | — | 0540-pro.js |
| PRO_INFO | 36927 | 32 | — | 0540-pro.js |
| proFeatures | 36963 | 7 | — | 0540-pro.js |
| proIco | 36993 | 6 | — | 0540-pro.js |
| freeFeatures | 37000 | 6 | — | 0540-pro.js |
| openPro | 37006 | 7 | — | 0540-pro.js |
| proStrip | 37017 | 18 | — | 0540-pro.js |
| fillPro | 37035 | 78 | — | 0540-pro.js |
| buyPro | 37113 | 4 | — | 0540-pro.js |
| restorePro | 37117 | 5 | — | 0540-pro.js |
| proChanged | 37123 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37139 | 30 | — | 0550-export.js |
| plainNumber | 37174 | 4 | — | 0550-export.js |
| clearHistImport | 37186 | 4 | histImport | 0550-export.js |
| importHistory | 37190 | 6 | histImport | 0550-export.js |
| csvContext | 37211 | 6 | — | 0550-export.js |
| readContext | 37217 | 13 | — | 0550-export.js |
| mapSnapshot | 37230 | 1 | — | 0550-export.js |
| fitFormOk | 37235 | 1 | — | 0550-export.js |
| histArith | 37236 | 1 | — | 0550-export.js |
| histValueOk | 37237 | 1 | — | 0550-export.js |
| saysExact | 37240 | 1 | — | 0550-export.js |
| keptValueOk | 37241 | 1 | — | 0550-export.js |
| histDec | 37249 | 1 | — | 0550-export.js |
| histKindCell | 37257 | 1 | — | 0550-export.js |
| histValueCell | 37265 | 1 | — | 0550-export.js |
| histSolFits | 37268 | 9 | — | 0550-export.js |
| histValueFits | 37280 | 21 | — | 0550-export.js |
| histToolFromFile | 37305 | 15 | — | 0550-export.js |
| exprForm | 37324 | 1 | — | 0550-export.js |
| histKeyExpr | 37325 | 1 | — | 0550-export.js |
| histFromComma | 37327 | 7 | — | 0550-export.js |
| histFromFile | 37338 | 6 | — | 0550-export.js |
| histExprFromFile | 37347 | 4 | — | 0550-export.js |
| histMinute | 37353 | 1 | — | 0550-export.js |
| histFileSame | 37366 | 23 | — | 0550-export.js |
| histAnswerKey | 37392 | 6 | — | 0550-export.js |
| histSameLine | 37401 | 2 | — | 0550-export.js |
| renumberRead | 37407 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37422 | 6 | — | 0550-export.js |
| parseHistoryFile | 37429 | 94 | — | 0550-export.js |
| histCsvKey | 37548 | 1 | — | 0550-export.js |
| readHistoryFile | 37557 | 85 | histPinned | 0550-export.js |
| historyFileText | 37646 | 1 | — | 0550-export.js |
| exportHistory | 37649 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37680 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37685 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37693 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37703 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37709 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37718 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37736 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37766 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37789 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37796 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37833 | 7 | — | 0570-back-pause.js |
| resetKeys | 37844 | 5 | — | 0570-back-pause.js |
| resetSheet | 37849 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37874 | 12 | — | 0570-back-pause.js |
| undoReady | 37888 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37892 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37894 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37897 | 7 | — | 0570-back-pause.js |
| resetAll | 37904 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37934 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37943 | 23 | — | 0570-back-pause.js |
| defsOf | 37966 | 1 | — | 0570-back-pause.js |
| namesGone | 37968 | 10 | — | 0570-back-pause.js |
| putBackLater | 37981 | 7 | — | 0570-back-pause.js |
| lostSheet | 37990 | 10 | — | 0570-back-pause.js |
| resetUndo | 38000 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38061 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38070 | 4 | — | 0570-back-pause.js |
| plainObj | 38074 | 1 | — | 0570-back-pause.js |
| keptInner | 38076 | 1 | — | 0570-back-pause.js |
| nameOk | 38078 | 1 | — | 0570-back-pause.js |
| textOk | 38079 | 1 | — | 0570-back-pause.js |
| defVarOk | 38080 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38081 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38084 | 2 | — | 0570-back-pause.js |
| backupValue | 38087 | 57 | — | 0570-back-pause.js |
| backupCheck | 38147 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38196 | 4 | — | 0570-back-pause.js |
| utf8Size | 38221 | 10 | — | 0570-back-pause.js |
| megabytes | 38231 | 1 | — | 0570-back-pause.js |
| groupedInt | 38232 | 1 | — | 0570-back-pause.js |
| backupOver | 38234 | 35 | — | 0570-back-pause.js |
| backupData | 38270 | 24 | — | 0570-back-pause.js |
| backupExport | 38294 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38331 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38345 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38363 | 13 | — | 0570-back-pause.js |
| backupArrived | 38377 | 7 | — | 0570-back-pause.js |
| backupSheet | 38385 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38415 | 1 | — | 0570-back-pause.js |
| defineEach | 38417 | 13 | — | 0570-back-pause.js |
| backupApply | 38430 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38481 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38482 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38515 | 3 | — | 0580-boot.js |
| activeSkin | 38518 | 1 | — | 0580-boot.js |
| skinFace | 38520 | 6 | — | 0580-boot.js |
| openSettingAt | 38527 | 8 | — | 0580-boot.js |
| openThemes | 38536 | 5 | — | 0580-boot.js |
| closeSkinTip | 38546 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38547 | 21 | skinTip | 0580-boot.js |
| tellBars | 38571 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38581 | 7 | — | 0580-boot.js |
| addKeyHint | 38589 | 4 | — | 0580-boot.js |
| syncKeyHints | 38593 | 6 | — | 0580-boot.js |
| fitKeyHints | 38601 | 13 | — | 0580-boot.js |
| applyTheme | 38615 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38646 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38671 | 19 | — | 0580-boot.js |
| chooseLanguage | 38693 | 5 | — | 0580-boot.js |
| langAutoLabel | 38699 | 5 | — | 0580-boot.js |
| langAutoNote | 38704 | 1 | — | 0580-boot.js |
| setLanguage | 38705 | 25 | — | 0580-boot.js |
| boot | 38754 | 29 | — | 0580-boot.js |
| startupMark | 38788 | 8 | — | 0580-boot.js |
| startEngine | 38796 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
