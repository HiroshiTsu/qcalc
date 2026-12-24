# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,482、ページの関数の一番上の関数 1,675、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23438 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31367 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30398 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24830 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5410 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23182 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26268 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32123 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28266 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13975 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34931 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16902 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25482 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22267 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9263 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33175 | 187 | tools | 0480-tools-1.js |
| build3d | 19576 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21260 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20345 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17125 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22059 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11674 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29998 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26621 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32924 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16645 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17688 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4868 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16397 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14677 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11842 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1821 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2818 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28500 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1643 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11005 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1828 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2321 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 26793 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8379 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2783 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26922 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30271 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1825 | 53 | 2 | keepLine, releaseKept |
| histSel | 1803 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1830 | 8 | 2 | liveCell, liveCellOff |
| page | 2112 | 7 | 2 | setPage, settingsChanged |
| sugData | 12788 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1805 | 5 | 2 | memAdd, memOp |
| backupTip | 37110 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1803 | 4 | 2 | closeNews, showNews |
| fromBand | 1831 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5359 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5359 | 3 | 2 | commit, commitWork |
| skinTip | 37175 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1803 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1830 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1901 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1829 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5359 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12227 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12788 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35813 | 1 | 2 | clearHistImport, importHistory |
| S | 859 | 81 | 1 | openSettings |
| NF | 930 | 44 | 1 | applyNumFmt |
| commaMode | 930 | 34 | 1 | applyNumFmt |
| engineReady | 3524 | 11 | 1 | startEngine |
| ansNos | 1661 | 10 | 1 | setAnsNos |
| PRO | 1207 | 6 | 1 | proChanged |
| keysFolded | 2365 | 6 | 1 | foldKeys |
| dualKeys | 2321 | 5 | 1 | applyDualKeys |
| histTouching | 1844 | 4 | 1 | histTouchEnd |
| rpnKeys | 2276 | 4 | 1 | buildKeypad |
| digitsSeen | 27704 | 4 | 1 | digitsMark |
| histReveal | 1834 | 3 | 1 | revealHistLine |
| pinch | 1961 | 3 | 1 | bindPinch |
| engineName | 35327 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1829 | 2 | 1 | showPreview |
| progEl | 2493 | 2 | 1 | progBand |
| rpnEl | 2693 | 2 | 1 | rpnPaint |
| previewTimer | 3524 | 2 | 1 | exprChanged |
| busyTimer | 5359 | 2 | 1 | commitWork |
| flashTimer | 5701 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 810 | 1 | 1 | applyTextSize |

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
| textMax | 788 | 1 | — | 0040-settings.js |
| clampText | 789 | 1 | — | 0040-settings.js |
| textFactor | 790 | 1 | — | 0040-settings.js |
| textScale | 791 | 1 | — | 0040-settings.js |
| histScale | 792 | 1 | — | 0040-settings.js |
| wrapMode | 800 | 1 | — | 0040-settings.js |
| wrapChars | 801 | 1 | — | 0040-settings.js |
| applyWrap | 802 | 5 | — | 0040-settings.js |
| applyTextSize | 811 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 827 | 5 | refitT | 0040-settings.js |
| setTextFactor | 834 | 8 | — | 0040-settings.js |
| saveSettings | 892 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 912 | 4 | — | 0050-number-format.js |
| localeFormat | 919 | 11 | — | 0050-number-format.js |
| groupLike | 937 | 14 | — | 0050-number-format.js |
| applyNumFmt | 952 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 984 | 14 | — | 0050-number-format.js |
| isDigit | 998 | 1 | — | 0050-number-format.js |
| ungroupDots | 1004 | 5 | — | 0050-number-format.js |
| unApart | 1012 | 1 | — | 0050-number-format.js |
| toInternal | 1013 | 12 | — | 0050-number-format.js |
| basedPoint | 1026 | 1 | — | 0050-number-format.js |
| toDisplay | 1031 | 1 | — | 0050-number-format.js |
| answerDisplay | 1033 | 1 | — | 0050-number-format.js |
| withSigns | 1034 | 7 | — | 0050-number-format.js |
| displayed | 1041 | 8 | — | 0050-number-format.js |
| mathSource | 1066 | 13 | — | 0050-number-format.js |
| commaMath | 1080 | 17 | — | 0050-number-format.js |
| decSign | 1098 | 1 | — | 0050-number-format.js |
| digitSpaces | 1110 | 27 | — | 0050-number-format.js |
| groupedRun | 1140 | 11 | — | 0050-number-format.js |
| barsProblem | 1154 | 5 | — | 0050-number-format.js |
| formatProblem | 1160 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1208 | 8 | — | 0060-pro.js |
| proOffered | 1216 | 1 | — | 0060-pro.js |
| hasPro | 1217 | 1 | — | 0060-pro.js |
| proGate | 1288 | 6 | — | 0060-pro.js |
| maxPrecision | 1294 | 1 | — | 0060-pro.js |
| try3dLeft | 1304 | 4 | — | 0060-pro.js |
| can3d | 1308 | 1 | — | 0060-pro.js |
| may3d | 1310 | 1 | — | 0060-pro.js |
| open3dOk | 1312 | 6 | — | 0060-pro.js |
| startTry3d | 1318 | 6 | — | 0060-pro.js |
| endTry3d | 1325 | 7 | — | 0060-pro.js |
| showTry3d | 1332 | 1 | — | 0060-pro.js |
| trycadLeft | 1337 | 1 | — | 0060-pro.js |
| trycadMark | 1341 | 1 | — | 0060-pro.js |
| trycadWasOn | 1342 | 1 | — | 0060-pro.js |
| cadOk | 1343 | 12 | — | 0060-pro.js |
| endTrycad | 1355 | 6 | — | 0060-pro.js |
| left3d | 1363 | 6 | — | 0060-pro.js |
| reviewApi | 1393 | 4 | — | 0060-pro.js |
| reviewRec | 1397 | 1 | — | 0060-pro.js |
| installTime | 1405 | 6 | — | 0060-pro.js |
| reviewWhy | 1412 | 22 | — | 0060-pro.js |
| reviewMoment | 1435 | 6 | — | 0060-pro.js |
| askReview | 1441 | 6 | — | 0060-pro.js |
| reviewNote | 1447 | 1 | — | 0060-pro.js |
| noteUse | 1453 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1458 | 9 | — | 0060-pro.js |
| reviewDone | 1468 | 7 | — | 0060-pro.js |
| decimalsOnly | 1482 | 1 | — | 0060-pro.js |
| optsFor | 1483 | 4 | — | 0060-pro.js |
| addNotes | 1490 | 4 | — | 0060-pro.js |
| exactBeside | 1497 | 4 | — | 0060-pro.js |
| plainerForms | 1501 | 17 | — | 0060-pro.js |
| engineOpts | 1518 | 7 | — | 0060-pro.js |
| timeLimit | 1548 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1566 | 14 | — | 0070-history.js |
| histLineCheck | 1608 | 16 | — | 0070-history.js |
| validAnsNo | 1624 | 1 | — | 0070-history.js |
| histNoOf | 1642 | 1 | — | 0070-history.js |
| numberLines | 1645 | 6 | histNo | 0070-history.js |
| ansSkip | 1660 | 1 | — | 0070-history.js |
| setAnsNos | 1669 | 4 | ansNos | 0070-history.js |
| ansOf | 1675 | 13 | — | 0070-history.js |
| ansFollowHistory | 1690 | 9 | — | 0070-history.js |
| ansOfNow | 1700 | 7 | — | 0070-history.js |
| keepAsAns | 1709 | 15 | — | 0070-history.js |
| ansAgain | 1724 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1747 | 6 | — | 0070-history.js |
| ansNowAt | 1754 | 6 | — | 0070-history.js |
| toAsk | 1775 | 1 | — | 0070-history.js |
| askUses | 1776 | 16 | — | 0070-history.js |
| saveHistoryNow | 1793 | 1 | — | 0070-history.js |
| trimHistory | 1796 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1855 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1861 | 1 | — | 0080-elements-1.js |
| histUser | 1862 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1863 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1889 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1904 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1915 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1937 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1943 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1962 | 1 | — | 0080-elements-1.js |
| pinchApply | 1965 | 9 | — | 0080-elements-1.js |
| freezeLong | 1978 | 9 | — | 0080-elements-1.js |
| thawLong | 1987 | 1 | — | 0080-elements-1.js |
| bindPinch | 1988 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2098 | 1 | — | 0080-elements-1.js |
| makeKey | 2137 | 46 | — | 0080-elements-1.js |
| bindPress | 2186 | 25 | — | 0080-elements-1.js |
| openVarPop | 2214 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2226 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2232 | 1 | — | 0080-elements-1.js |
| symPage | 2236 | 23 | — | 0080-elements-1.js |
| symFields | 2260 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2277 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2323 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2346 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2347 | 12 | — | 0080-elements-1.js |
| foldKeys | 2366 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2382 | 35 | — | 0080-elements-1.js |
| setPage | 2417 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2430 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2443 | 9 | — | 0080-elements-1.js |
| progOn | 2463 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2464 | 4 | — | 0080-elements-1.js |
| progType | 2469 | 7 | — | 0080-elements-1.js |
| progInt | 2477 | 5 | — | 0080-elements-1.js |
| progParts | 2482 | 11 | — | 0080-elements-1.js |
| progBand | 2494 | 10 | progEl | 0080-elements-1.js |
| progSave | 2504 | 1 | — | 0080-elements-1.js |
| rpnClean | 2520 | 10 | — | 0080-elements-1.js |
| rpnItem | 2531 | 8 | — | 0080-elements-1.js |
| rpnLine | 2540 | 1 | — | 0080-elements-1.js |
| rpnFill | 2542 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2549 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2556 | 1 | — | 0080-elements-1.js |
| rpnSave | 2558 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2559 | 1 | — | 0080-elements-1.js |
| rpnKey | 2563 | 7 | — | 0080-elements-1.js |
| rpnArg | 2573 | 14 | — | 0080-elements-1.js |
| rpnWork | 2590 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2600 | 1 | — | 0080-elements-1.js |
| rpnTake | 2601 | 16 | — | 0080-elements-1.js |
| rpnOp | 2617 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2642 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2653 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2664 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2670 | 7 | — | 0080-elements-1.js |
| rpnShown | 2681 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2694 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2723 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2726 | 6 | — | 0080-elements-1.js |
| progRefresh | 2733 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2738 | 37 | — | 0080-elements-1.js |
| offerUndo | 2784 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2789 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2807 | 8 | — | 0080-elements-1.js |
| nfOpts | 2819 | 1 | — | 0080-elements-1.js |
| tgt | 2823 | 1 | — | 0080-elements-1.js |
| boxed | 2823 | 1 | — | 0080-elements-1.js |
| targetChanged | 2824 | 1 | — | 0080-elements-1.js |
| boxSelected | 2826 | 1 | — | 0080-elements-1.js |
| insert | 2829 | 34 | — | 0080-elements-1.js |
| naturalKey | 2868 | 17 | — | 0080-elements-1.js |
| naturalMove | 2887 | 11 | — | 0080-elements-1.js |
| mlOn | 2906 | 1 | — | 0080-elements-1.js |
| mlSetup | 2917 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2948 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2950 | 1 | — | 0080-elements-1.js |
| mlFromField | 2954 | 22 | — | 0080-elements-1.js |
| mlPlain | 2976 | 5 | — | 0080-elements-1.js |
| mlChanged | 2983 | 9 | — | 0080-elements-1.js |
| mlText | 2992 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2993 | 2 | — | 0080-elements-1.js |
| mlWords | 2996 | 5 | — | 0080-elements-1.js |
| mlInsert | 3002 | 14 | — | 0080-elements-1.js |
| mlAction | 3017 | 8 | — | 0080-elements-1.js |
| action | 3025 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3115 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3234 | 14 | — | 0080-elements-1.js |
| autosize | 3248 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3270 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3277 | 15 | — | 0080-elements-1.js |
| revealX | 3292 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3315 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3350 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3351 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3385 | 1 | — | 0086-key-modes.js |
| kmParen | 3387 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3393 | 5 | — | 0086-key-modes.js |
| kmBuild | 3398 | 12 | — | 0086-key-modes.js |
| kmTitle | 3410 | 1 | — | 0086-key-modes.js |
| kmChoose | 3411 | 5 | — | 0086-key-modes.js |
| kmSet | 3416 | 4 | — | 0086-key-modes.js |
| kmSync | 3421 | 22 | — | 0086-key-modes.js |
| kmLeave | 3444 | 1 | — | 0086-key-modes.js |
| focusExpr | 3445 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3458 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3477 | 9 | — | 0090-elements-2.js |
| givenExpr | 3493 | 21 | — | 0090-elements-2.js |
| normalizeField | 3514 | 7 | — | 0090-elements-2.js |
| noteField | 3531 | 9 | — | 0090-elements-2.js |
| stepField | 3540 | 13 | — | 0090-elements-2.js |
| syncTyping | 3555 | 1 | — | 0090-elements-2.js |
| exprChanged | 3556 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3577 | 1 | — | 0090-elements-2.js |
| asRead | 3578 | 1 | — | 0090-elements-2.js |
| treeProblem | 3580 | 17 | — | 0090-elements-2.js |
| isOpen | 3598 | 1 | — | 0090-elements-2.js |
| updateMathView | 3602 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3635 | 9 | — | 0090-elements-2.js |
| mathMarks | 3647 | 9 | — | 0090-elements-2.js |
| naturalSource | 3660 | 8 | — | 0090-elements-2.js |
| revealAt | 3668 | 10 | — | 0090-elements-2.js |
| revealIn | 3679 | 5 | — | 0090-elements-2.js |
| inputNotes | 3716 | 75 | — | 0090-elements-2.js |
| withNotes | 3793 | 10 | — | 0090-elements-2.js |
| previewFor | 3805 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3830 | 9 | — | 0090-elements-2.js |
| previewRefs | 3842 | 9 | — | 0090-elements-2.js |
| runPreview | 3851 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3888 | 16 | — | 0090-elements-2.js |
| shownText | 3905 | 6 | — | 0090-elements-2.js |
| displayResult | 3911 | 6 | — | 0090-elements-2.js |
| copyResultText | 3919 | 5 | — | 0090-elements-2.js |
| latexOf | 3927 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3961 | 20 | — | 0090-elements-2.js |
| ungroupText | 3983 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3989 | 4 | — | 0090-elements-2.js |
| resultText | 3993 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4004 | 40 | — | 0090-elements-2.js |
| supText | 4057 | 1 | — | 0090-elements-2.js |
| topApprox | 4059 | 13 | — | 0090-elements-2.js |
| resultLines | 4073 | 7 | — | 0090-elements-2.js |
| hasUnits | 4081 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4087 | 7 | — | 0090-elements-2.js |
| numberNodes | 4097 | 41 | — | 0090-elements-2.js |
| plainInto | 4139 | 14 | — | 0090-elements-2.js |
| groupText | 4159 | 14 | — | 0090-elements-2.js |
| mathWords | 4177 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4241 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4272 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4309 | 7 | — | 0090-elements-2.js |
| showResult | 4316 | 20 | — | 0090-elements-2.js |
| showReply | 4336 | 1 | — | 0090-elements-2.js |
| fitLines | 4339 | 33 | — | 0090-elements-2.js |
| isMathWord | 4375 | 1 | — | 0090-elements-2.js |
| mathResult | 4378 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4589 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4590 | 6 | — | 0090-elements-2.js |
| kindText | 4628 | 7 | — | 0090-elements-2.js |
| localMessage | 4637 | 15 | — | 0090-elements-2.js |
| sayable | 4660 | 1 | — | 0090-elements-2.js |
| POLE | 4661 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4662 | 1 | — | 0090-elements-2.js |
| typedCall | 4664 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4668 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4679 | 1 | — | 0100-giac-1.js |
| casKind | 4683 | 4 | — | 0100-giac-1.js |
| lateReply | 4687 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4689 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4700 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4701 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4711 | 7 | — | 0100-giac-1.js |
| casHint | 4719 | 13 | — | 0100-giac-1.js |
| casLoad | 4735 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4739 | 9 | — | 0100-giac-1.js |
| casFailText | 4750 | 1 | — | 0100-giac-1.js |
| casPlain | 4757 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4758 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4763 | 6 | — | 0100-giac-1.js |
| casChecks | 4772 | 1 | — | 0100-giac-1.js |
| casSame | 4773 | 1 | — | 0100-giac-1.js |
| casClose | 4773 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4774 | 1 | — | 0100-giac-1.js |
| casCheck | 4774 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4781 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4811 | 21 | — | 0100-giac-1.js |
| casAngled | 4837 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4843 | 12 | — | 0100-giac-1.js |
| casSigned | 4858 | 9 | — | 0100-giac-1.js |
| casTry | 4868 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5014 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5037 | 64 | — | 0100-giac-1.js |
| whyNone | 5102 | 6 | — | 0100-giac-1.js |
| topArgs | 5109 | 10 | — | 0100-giac-1.js |
| orderNote | 5121 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5124 | 1 | — | 0100-giac-1.js |
| engineForm | 5125 | 1 | — | 0100-giac-1.js |
| exactAgain | 5136 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5147 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5185 | 15 | — | 0100-giac-1.js |
| quantityName | 5200 | 1 | — | 0100-giac-1.js |
| dimText | 5202 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5214 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5219 | 25 | — | 0100-giac-1.js |
| showPreview | 5252 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5264 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5265 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5266 | 36 | — | 0100-giac-1.js |
| inchHint | 5305 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5316 | 1 | — | 0100-giac-1.js |
| symbolNote | 5319 | 21 | — | 0100-giac-1.js |
| inchNote | 5340 | 11 | — | 0100-giac-1.js |
| cutMessage | 5352 | 6 | — | 0100-giac-1.js |
| later | 5372 | 1 | — | 0100-giac-1.js |
| commit | 5387 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5407 | 3 | — | 0100-giac-1.js |
| commitWork | 5410 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5695 | 1 | — | 0100-giac-1.js |
| keptStale | 5696 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5698 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5702 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5712 | 12 | — | 0100-giac-1.js |
| keepLine | 5724 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5765 | 20 | — | 0100-giac-1.js |
| releaseKept | 5787 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5819 | 1 | — | 0100-giac-1.js |
| keptCut | 5826 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5877 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5902 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5912 | 16 | — | 0100-giac-1.js |
| definitionMade | 5928 | 24 | — | 0100-giac-1.js |
| setInput | 5952 | 12 | — | 0100-giac-1.js |
| hasAns | 5970 | 1 | — | 0110-giac-2.js |
| ansResolved | 5971 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5992 | 7 | — | 0110-giac-2.js |
| announce | 6024 | 7 | — | 0110-giac-2.js |
| formBoxes | 6057 | 1 | — | 0110-giac-2.js |
| cfRow | 6059 | 1 | — | 0110-giac-2.js |
| cfCol | 6060 | 1 | — | 0110-giac-2.js |
| cfOp | 6061 | 1 | — | 0110-giac-2.js |
| cfBig | 6062 | 1 | — | 0110-giac-2.js |
| cfT | 6063 | 1 | — | 0110-giac-2.js |
| cfLbl | 6064 | 1 | — | 0110-giac-2.js |
| textWidth | 6164 | 1 | — | 0110-giac-2.js |
| cfTeX | 6166 | 1 | — | 0110-giac-2.js |
| renderTeX | 6167 | 4 | — | 0110-giac-2.js |
| scanBox | 6175 | 11 | — | 0110-giac-2.js |
| boxText | 6187 | 5 | — | 0110-giac-2.js |
| asUnknown | 6195 | 5 | — | 0110-giac-2.js |
| formUnknown | 6203 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6205 | 9 | — | 0110-giac-2.js |
| formVar | 6215 | 5 | — | 0110-giac-2.js |
| formValue | 6220 | 10 | — | 0110-giac-2.js |
| eqNames | 6231 | 4 | — | 0110-giac-2.js |
| countEq | 6235 | 1 | — | 0110-giac-2.js |
| formProblems | 6237 | 36 | — | 0110-giac-2.js |
| formMissing | 6274 | 9 | — | 0110-giac-2.js |
| openForm | 6284 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6407 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6469 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6493 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6543 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6547 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6582 | 7 | — | 0110-giac-2.js |
| showCellPos | 6589 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6594 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6623 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6633 | 1 | — | 0110-giac-2.js |
| buildEquations | 6634 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6668 | 2 | — | 0110-giac-2.js |
| removeEquation | 6670 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6681 | 6 | — | 0110-giac-2.js |
| eqSide | 6688 | 5 | — | 0110-giac-2.js |
| solveExpr | 6693 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6707 | 4 | — | 0110-giac-2.js |
| closeForm | 6711 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6723 | 4 | — | 0110-giac-2.js |
| focusBox | 6730 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6739 | 11 | — | 0110-giac-2.js |
| formEnter | 6753 | 17 | — | 0110-giac-2.js |
| formChanged | 6770 | 68 | — | 0110-giac-2.js |
| revealResult | 6842 | 14 | — | 0110-giac-2.js |
| formInsert | 6857 | 17 | — | 0110-giac-2.js |
| formCalculate | 6874 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6907 | 8 | — | 0110-giac-2.js |
| formRestore | 6915 | 8 | — | 0110-giac-2.js |
| formRemember | 6924 | 19 | — | 0110-giac-2.js |
| keepDraft | 6946 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6951 | 5 | — | 0110-giac-2.js |
| formStep | 6957 | 14 | — | 0110-giac-2.js |
| formClear | 6971 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6982 | 23 | — | 0110-giac-2.js |
| matrixCells | 7006 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7016 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7029 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7046 | 11 | — | 0110-giac-2.js |
| pasteValue | 7059 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7067 | 10 | — | 0110-giac-2.js |
| pastedValues | 7078 | 12 | — | 0110-giac-2.js |
| pasteText | 7092 | 6 | — | 0110-giac-2.js |
| clipApi | 7101 | 1 | — | 0110-giac-2.js |
| clipShow | 7104 | 4 | — | 0110-giac-2.js |
| clipLook | 7108 | 8 | — | 0110-giac-2.js |
| clipPaste | 7116 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7129 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7196 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7205 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7234 | 27 | — | 0110-giac-2.js |
| parseBlock | 7261 | 17 | — | 0110-giac-2.js |
| formPaste | 7278 | 42 | — | 0110-giac-2.js |
| splitTop | 7322 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7333 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7376 | 9 | — | 0110-giac-2.js |
| hasX | 7391 | 1 | — | 0110-giac-2.js |
| r6 | 7392 | 1 | — | 0110-giac-2.js |
| eqVars | 7393 | 4 | — | 0110-giac-2.js |
| formGraphable | 7397 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7417 | 12 | — | 0110-giac-2.js |
| around | 7429 | 1 | — | 0110-giac-2.js |
| pairText | 7430 | 1 | — | 0110-giac-2.js |
| formGraph | 7431 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7515 | 11 | — | 0120-giac-3.js |
| plotSystem | 7527 | 15 | — | 0120-giac-3.js |
| matrixRows | 7553 | 15 | — | 0120-giac-3.js |
| graphRoute | 7568 | 39 | — | 0120-giac-3.js |
| graphOf | 7607 | 23 | — | 0120-giac-3.js |
| graphLabel | 7631 | 2 | — | 0120-giac-3.js |
| plottable | 7638 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7647 | 1 | — | 0120-giac-3.js |
| beforeClose | 7649 | 4 | — | 0120-giac-3.js |
| selectBox | 7655 | 17 | — | 0120-giac-3.js |
| firstPart | 7674 | 1 | — | 0120-giac-3.js |
| referenceParts | 7688 | 1 | — | 0120-giac-3.js |
| referenceText | 7689 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7690 | 1 | — | 0120-giac-3.js |
| lineRefs | 7692 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7693 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7720 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7741 | 22 | — | 0120-giac-3.js |
| putAns | 7767 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7778 | 1 | — | 0120-giac-3.js |
| isOwnName | 7789 | 1 | — | 0120-giac-3.js |
| ansApart | 7790 | 1 | — | 0120-giac-3.js |
| ansFixed | 7791 | 12 | — | 0120-giac-3.js |
| ansNot | 7803 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7817 | 1 | — | 0120-giac-3.js |
| hasConstant | 7848 | 4 | — | 0120-giac-3.js |
| rowValue | 7853 | 9 | — | 0120-giac-3.js |
| insertText | 7865 | 1 | — | 0120-giac-3.js |
| wrapValue | 7866 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7869 | 7 | — | 0120-giac-3.js |
| roundHowText | 7877 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7883 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7889 | 1 | — | 0120-giac-3.js |
| sureZeros | 7894 | 5 | — | 0120-giac-3.js |
| farFrom | 7900 | 8 | — | 0120-giac-3.js |
| halfUlp | 7909 | 1 | — | 0120-giac-3.js |
| keptValue | 7917 | 8 | — | 0120-giac-3.js |
| applyUnc | 7927 | 1 | — | 0120-giac-3.js |
| settlePM | 7932 | 1 | — | 0120-giac-3.js |
| settleUnc | 7937 | 23 | — | 0120-giac-3.js |
| pmRight | 7977 | 1 | — | 0120-giac-3.js |
| lossKind | 7978 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7993 | 1 | — | 0120-giac-3.js |
| lossFound | 7997 | 18 | — | 0120-giac-3.js |
| settleLoss | 8017 | 35 | — | 0120-giac-3.js |
| lossPreview | 8054 | 6 | — | 0120-giac-3.js |
| decParts | 8062 | 1 | — | 0120-giac-3.js |
| sigDigits | 8064 | 1 | — | 0120-giac-3.js |
| roundSig | 8066 | 1 | — | 0120-giac-3.js |
| decAgree | 8068 | 1 | — | 0120-giac-3.js |
| curPrecision | 8070 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8074 | 1 | — | 0120-giac-3.js |
| ansBack | 8090 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8108 | 1 | — | 0120-giac-3.js |
| bigGet | 8114 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8117 | 1 | — | 0120-giac-3.js |
| bigTried | 8118 | 1 | — | 0120-giac-3.js |
| hpGet | 8119 | 1 | — | 0120-giac-3.js |
| selUnc | 8123 | 5 | — | 0120-giac-3.js |
| lineUsable | 8129 | 1 | — | 0120-giac-3.js |
| refApprox | 8131 | 7 | — | 0120-giac-3.js |
| refineRefs | 8142 | 36 | — | 0120-giac-3.js |
| askExact | 8184 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8192 | 10 | — | 0120-giac-3.js |
| knowSure | 8204 | 26 | — | 0120-giac-3.js |
| sureRefs | 8231 | 6 | — | 0120-giac-3.js |
| lineAgain | 8242 | 1 | — | 0120-giac-3.js |
| ungrouped | 8243 | 1 | — | 0120-giac-3.js |
| bigExact | 8244 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8285 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8297 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8303 | 4 | — | 0120-giac-3.js |
| insertResult | 8308 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8346 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8355 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8357 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8363 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8364 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8372 | 1 | — | 0120-giac-3.js |
| renderHistory | 8380 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8419 | 4 | — | 0120-giac-3.js |
| drawOlder | 8423 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8438 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8442 | 12 | — | 0120-giac-3.js |
| historyItem | 8455 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8518 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8544 | 16 | — | 0120-giac-3.js |
| oneItems | 8567 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8568 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8569 | 11 | — | 0120-giac-3.js |
| oneLines | 8580 | 14 | — | 0120-giac-3.js |
| edgeFade | 8596 | 6 | — | 0120-giac-3.js |
| fadeSel | 8606 | 1 | — | 0120-giac-3.js |
| fadesIn | 8607 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8620 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8632 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8663 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8715 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8716 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8724 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8759 | 1 | — | 0120-giac-3.js |
| historyMenu | 8760 | 93 | — | 0120-giac-3.js |
| functionOfX | 8856 | 8 | — | 0120-giac-3.js |
| outerParens | 8865 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8884 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8943 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8953 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8963 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8976 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8981 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8993 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8995 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9008 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9011 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9031 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9037 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9038 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9045 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9075 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9076 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9080 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9098 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9216 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9263 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9454 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9516 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9551 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9572 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10686 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10700 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10703 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10709 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10710 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10727 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10731 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10732 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10744 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10754 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10816 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10856 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10989 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11031 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11038 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11039 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11051 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11052 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11053 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11054 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11060 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11086 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11097 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11111 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11177 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11219 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11228 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11237 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11246 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11256 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11272 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11281 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11297 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11302 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11314 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11315 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11317 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11320 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11326 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11339 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11340 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11342 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11349 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11367 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11378 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11383 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11397 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11413 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11420 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11428 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11429 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11478 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11480 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11524 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11542 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11550 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11571 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11572 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11585 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11601 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11635 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11649 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11656 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11657 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11669 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11674 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11834 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11844 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11862 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11871 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11892 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11898 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11919 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11925 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11935 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11950 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11982 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11987 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12026 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12056 | 4 | — | 0150-a-line-of-the.js |
| layers | 12060 | 17 | — | 0150-a-line-of-the.js |
| panel | 12079 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12124 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12199 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12207 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12228 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12233 | 14 | — | 0160-examples.js |
| runStarter | 12247 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12257 | 1 | — | 0160-examples.js |
| useExample | 12399 | 5 | — | 0160-examples.js |
| openExamples | 12404 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12438 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12478 | 7 | — | 0170-catalogs.js |
| catName | 12522 | 1 | — | 0170-catalogs.js |
| openCatalog | 12641 | 68 | — | 0170-catalogs.js |
| localName | 12714 | 6 | — | 0170-catalogs.js |
| catalogRow | 12720 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12761 | 11 | — | 0170-catalogs.js |
| useItem | 12772 | 5 | — | 0170-catalogs.js |
| unitText | 12814 | 5 | — | 0170-catalogs.js |
| loadSugData | 12819 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12826 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12854 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12870 | 15 | — | 0170-catalogs.js |
| unitsIn | 12887 | 14 | — | 0170-catalogs.js |
| unitNote | 12901 | 1 | — | 0170-catalogs.js |
| conversionChips | 12936 | 13 | — | 0170-catalogs.js |
| nameChips | 12951 | 40 | — | 0170-catalogs.js |
| unitCategory | 12992 | 4 | — | 0170-catalogs.js |
| showSuggest | 12996 | 11 | — | 0170-catalogs.js |
| applySuggest | 13008 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13035 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13077 | 62 | — | 0170-catalogs.js |
| argContext | 13145 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13163 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13200 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13232 | 1 | — | 0180-plot.js |
| topParts | 13234 | 12 | — | 0180-plot.js |
| topEquals | 13247 | 9 | — | 0180-plot.js |
| polarText | 13257 | 1 | — | 0180-plot.js |
| lineItems | 13259 | 28 | — | 0180-plot.js |
| equal2dKey | 13291 | 1 | — | 0180-plot.js |
| equal2dFor | 13292 | 9 | — | 0180-plot.js |
| plotItems | 13301 | 7 | — | 0180-plot.js |
| itemDefines | 13311 | 1 | — | 0180-plot.js |
| boxKind | 13326 | 1 | — | 0180-plot.js |
| tRange | 13328 | 1 | — | 0180-plot.js |
| sampleCurve | 13330 | 27 | — | 0180-plot.js |
| marchCells | 13359 | 48 | — | 0180-plot.js |
| gridAxis | 13407 | 1 | — | 0180-plot.js |
| computeImplicit | 13409 | 50 | — | 0180-plot.js |
| implicitWindow | 13460 | 8 | — | 0180-plot.js |
| shownExpr | 13471 | 1 | — | 0180-plot.js |
| setItems | 13472 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13512 | 1 | — | 0190-sliders.js |
| sliderLetters | 13514 | 10 | — | 0190-sliders.js |
| withSliders | 13525 | 4 | — | 0190-sliders.js |
| sliderOf | 13532 | 9 | — | 0190-sliders.js |
| sliderSet | 13541 | 5 | — | 0190-sliders.js |
| sliderValues | 13546 | 5 | — | 0190-sliders.js |
| sliderShown | 13551 | 1 | — | 0190-sliders.js |
| sliderBox | 13554 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13682 | 22 | — | 0190-sliders.js |
| sliderGif | 13706 | 39 | — | 0190-sliders.js |
| frameWithBand | 13746 | 12 | — | 0190-sliders.js |
| closedCurve | 13760 | 6 | — | 0190-sliders.js |
| selfCrossings | 13772 | 35 | — | 0190-sliders.js |
| crossesItself | 13807 | 38 | — | 0190-sliders.js |
| overlapShare | 13848 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13884 | 1 | — | 0190-sliders.js |
| curveValue | 13885 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13901 | 23 | — | 0190-sliders.js |
| computeCurves | 13924 | 12 | — | 0190-sliders.js |
| curvesBox | 13937 | 8 | — | 0190-sliders.js |
| drawCurves | 13945 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13965 | 10 | — | 0190-sliders.js |
| openPlot | 13975 | 211 | — | 0190-sliders.js |
| openPlotWith | 14194 | 30 | — | 0190-sliders.js |
| askEngine | 14229 | 4 | — | 0190-sliders.js |
| askNumber | 14238 | 4 | — | 0190-sliders.js |
| askText | 14244 | 1 | — | 0190-sliders.js |
| withoutC | 14248 | 8 | — | 0190-sliders.js |
| applyPending | 14257 | 45 | — | 0190-sliders.js |
| compute | 14302 | 98 | — | 0190-sliders.js |
| autoView | 14400 | 50 | — | 0190-sliders.js |
| ctlRoom | 14451 | 4 | — | 0190-sliders.js |
| withoutRoom | 14456 | 5 | — | 0190-sliders.js |
| gifRoom | 14462 | 5 | — | 0190-sliders.js |
| niceStep | 14467 | 6 | — | 0190-sliders.js |
| fmt | 14474 | 7 | — | 0190-sliders.js |
| gridValues | 14483 | 8 | — | 0190-sliders.js |
| viewOk | 14492 | 4 | — | 0190-sliders.js |
| draw | 14496 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14607 | 27 | — | 0190-sliders.js |
| shortValue | 14636 | 10 | — | 0190-sliders.js |
| zoom | 14646 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14677 | 134 | — | 0190-sliders.js |
| showPoint | 14811 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14837 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14885 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14886 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14891 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14907 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14911 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14912 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14927 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14956 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14966 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14987 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15046 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15050 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15061 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15072 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15082 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15108 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15124 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15145 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15159 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15178 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15198 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15211 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15240 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15245 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15258 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15268 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15288 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15311 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15317 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15324 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15343 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15374 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15386 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15399 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15401 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15406 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15412 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15413 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15415 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15416 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15423 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15434 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15462 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15530 | 62 | — | 0230-area.js |
| syncAreaBox | 15593 | 8 | — | 0230-area.js |
| setAreaOpen | 15603 | 11 | — | 0230-area.js |
| revToggled | 15616 | 11 | — | 0230-area.js |
| revFailed | 15635 | 6 | — | 0230-area.js |
| revLit | 15641 | 1 | — | 0230-area.js |
| revTo3d | 15642 | 25 | — | 0230-area.js |
| revHint | 15669 | 13 | — | 0230-area.js |
| revReady | 15684 | 7 | — | 0230-area.js |
| buildShapes | 15695 | 27 | — | 0230-area.js |
| buildShapes2d | 15722 | 1 | — | 0230-area.js |
| drawShape2d | 15725 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15737 | 23 | — | 0230-area.js |
| areaG | 15760 | 1 | — | 0230-area.js |
| areaTyped | 15764 | 1 | — | 0230-area.js |
| areaPairChanged | 15765 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15837 | 16 | — | 0230-area.js |
| findCrossings | 15857 | 35 | — | 0230-area.js |
| crossingsOver | 15895 | 12 | — | 0230-area.js |
| niceNumber | 15909 | 14 | — | 0230-area.js |
| short | 15923 | 1 | — | 0230-area.js |
| splitRoots | 15925 | 8 | — | 0230-area.js |
| computeArea | 15936 | 11 | — | 0230-area.js |
| areaNotDrawn | 15948 | 10 | — | 0230-area.js |
| areaKey | 15959 | 4 | — | 0230-area.js |
| showAreaMode | 15963 | 7 | — | 0230-area.js |
| setAreaMode | 15970 | 11 | — | 0230-area.js |
| revealArea | 15982 | 9 | — | 0230-area.js |
| computeAreaOnly | 15992 | 75 | — | 0230-area.js |
| seriesY | 16069 | 11 | — | 0230-area.js |
| drawArea | 16080 | 88 | — | 0230-area.js |
| fmtK | 16169 | 5 | — | 0230-area.js |
| revState | 16175 | 4 | — | 0230-area.js |
| revUndoable | 16179 | 12 | — | 0230-area.js |
| revRestore | 16191 | 7 | — | 0230-area.js |
| revOpen | 16199 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16218 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16219 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16221 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16226 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16238 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16241 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16256 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16290 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16297 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16305 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16326 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16336 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16340 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16395 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16397 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16535 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16562 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16645 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16791 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16823 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16836 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16852 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16853 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16855 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16867 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16880 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16887 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16891 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16902 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17108 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17125 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17290 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17308 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17311 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17335 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17355 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17362 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17387 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17400 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17466 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17579 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17614 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17627 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17657 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17679 | 1 | — | 0260-volume.js |
| shapeTo3d | 17681 | 7 | — | 0260-volume.js |
| buildVolume3d | 17688 | 143 | — | 0260-volume.js |
| volumeAuto | 17833 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17845 | 6 | — | 0260-volume.js |
| drawSphere | 17853 | 26 | — | 0260-volume.js |
| clearVolume | 17880 | 8 | — | 0260-volume.js |
| setVolumeShade | 17890 | 15 | — | 0260-volume.js |
| solidNow | 17913 | 7 | — | 0260-volume.js |
| showSolidValues | 17920 | 17 | — | 0260-volume.js |
| solidRefresh | 17938 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17943 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17950 | 30 | — | 0260-volume.js |
| volumeSetup | 17981 | 10 | — | 0260-volume.js |
| realRegion | 18001 | 10 | — | 0260-volume.js |
| findRealRegion | 18011 | 58 | — | 0260-volume.js |
| signChanges | 18070 | 9 | — | 0260-volume.js |
| polar | 18079 | 1 | — | 0260-volume.js |
| regionExpr | 18082 | 6 | — | 0260-volume.js |
| regionNumeric | 18090 | 10 | — | 0260-volume.js |
| regionDigits | 18101 | 1 | — | 0260-volume.js |
| regionExact | 18107 | 1 | — | 0260-volume.js |
| regionIntegral | 18110 | 9 | — | 0260-volume.js |
| aboutValue | 18120 | 1 | — | 0260-volume.js |
| computeVolume | 18123 | 32 | — | 0260-volume.js |
| encOffer | 18158 | 9 | — | 0260-volume.js |
| computeSurface | 18169 | 64 | — | 0260-volume.js |
| encD | 18256 | 1 | — | 0260-volume.js |
| encGrid | 18258 | 5 | — | 0260-volume.js |
| encParts | 18264 | 22 | — | 0260-volume.js |
| encEdge | 18288 | 14 | — | 0260-volume.js |
| nearSimples | 18303 | 12 | — | 0260-volume.js |
| nearSimple | 18315 | 1 | — | 0260-volume.js |
| shiftSq | 18317 | 1 | — | 0260-volume.js |
| encValues | 18319 | 1 | — | 0260-volume.js |
| encRound | 18321 | 39 | — | 0260-volume.js |
| encRect | 18362 | 33 | — | 0260-volume.js |
| encSum | 18397 | 28 | — | 0260-volume.js |
| encNumeric | 18427 | 6 | — | 0260-volume.js |
| encText | 18434 | 12 | — | 0260-volume.js |
| encExpr | 18448 | 13 | — | 0260-volume.js |
| encIntegral | 18463 | 20 | — | 0260-volume.js |
| encRegion | 18486 | 34 | — | 0260-volume.js |
| computeEnclosed | 18521 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18611 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18612 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18625 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18637 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18658 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18660 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18760 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18833 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18850 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18850 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18852 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18859 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18874 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18882 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18888 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18922 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18932 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18944 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19028 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19034 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19043 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19122 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19124 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19133 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19158 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19189 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19255 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19275 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19288 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19299 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19300 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19306 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19364 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19365 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19366 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19367 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19368 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19369 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19406 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19420 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19421 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19427 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19451 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19460 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19495 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19502 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19505 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19512 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19530 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19537 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19563 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19570 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19575 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19576 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19763 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19776 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19826 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19834 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19850 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19884 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19902 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19903 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19910 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19916 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19928 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19933 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19948 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19967 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19988 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20038 | 10 | — | 0290-3d-plot-1.js |
| labText | 20049 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20052 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20053 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20064 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20079 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20084 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20103 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20118 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20147 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20149 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20151 | 1 | — | 0290-3d-plot-1.js |
| digits | 20153 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20163 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20167 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20174 | 29 | — | 0290-3d-plot-1.js |
| digText | 20204 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20213 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20215 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20217 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20221 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20233 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20313 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20322 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20338 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20345 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20518 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20545 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20574 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20595 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20607 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20620 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20633 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20691 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20694 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20723 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20801 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20832 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20873 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20918 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20925 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20931 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20940 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20945 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20951 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20952 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20953 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20957 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20958 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20959 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20967 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21019 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21043 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21100 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21130 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21163 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21187 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21194 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21253 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21260 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21471 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21490 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21533 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21536 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21537 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21539 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21543 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21549 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21664 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21713 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21733 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21868 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21881 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21938 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22059 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22224 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22267 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22468 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22489 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22491 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22502 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22521 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22552 | 1 | — | 0310-3d-plot-3.js |
| pp | 22554 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22557 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22564 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22574 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22581 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22619 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22659 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22667 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22674 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22704 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22706 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22713 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22730 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22744 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22819 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22934 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23004 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23033 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23086 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23111 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23170 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23182 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23434 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23438 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24225 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24238 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24259 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24290 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24510 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24511 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24513 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24522 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24523 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24525 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24528 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24529 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24535 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24546 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24547 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24560 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24593 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24607 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24627 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24650 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24674 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24695 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24710 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24730 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24756 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24767 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24791 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24804 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24830 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25367 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25373 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25375 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25394 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25452 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25456 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25462 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25470 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25482 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25688 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25691 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25694 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25695 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25696 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25722 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25729 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25741 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25750 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25770 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25793 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25799 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25803 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25822 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25860 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25904 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25938 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25940 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25941 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25947 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25949 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25961 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25974 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25986 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25997 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26016 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26029 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26051 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26058 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26070 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26075 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26120 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26148 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26163 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26200 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26268 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26488 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26513 | 14 | — | 0380-user-definitions.js |
| noteNames | 26528 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26547 | 8 | — | 0380-user-definitions.js |
| noArgument | 26556 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26557 | 27 | — | 0380-user-definitions.js |
| renameDef | 26588 | 9 | — | 0380-user-definitions.js |
| defsNow | 26598 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26604 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26620 | 1 | — | 0380-user-definitions.js |
| openDefs | 26621 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26767 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26775 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26794 | 9 | — | 0390-exchange-rates.js |
| openRates | 26803 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26838 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26848 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26849 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26858 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26869 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26879 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26923 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26944 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26956 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26969 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26982 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26983 | 28 | — | 0400-history-search-selection.js |
| selKey | 27016 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27017 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27041 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27066 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27074 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27103 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27111 | 12 | — | 0400-history-search-selection.js |
| selMore | 27123 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27196 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27201 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27213 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27214 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27230 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27239 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27265 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27291 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27305 | 7 | — | 0410-memory-keys.js |
| showMemory | 27312 | 10 | — | 0410-memory-keys.js |
| memOp | 27328 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27346 | 3 | — | 0410-memory-keys.js |
| memAdd | 27351 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27419 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27433 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27438 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27455 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27465 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27471 | 5 | — | 0420-what-is-new.js |
| closeNews | 27478 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27479 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27535 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27558 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27559 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27562 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27573 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27575 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27604 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27614 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27619 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27628 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27678 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27680 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27696 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27705 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27714 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27732 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27754 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27772 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27781 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27798 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27801 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27807 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27816 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27826 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27837 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27861 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27882 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27883 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27897 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27903 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27909 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27924 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28028 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28035 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28063 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28069 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28078 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28085 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28092 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28094 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28100 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28105 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28110 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28111 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28112 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28121 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28126 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28137 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28144 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28168 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28171 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28188 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28219 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28226 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28229 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28232 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28236 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28247 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28266 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28485 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28503 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28505 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28513 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28516 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28525 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28532 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28539 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28567 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28568 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28572 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28584 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28598 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28660 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28693 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28781 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28794 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28827 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28891 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28893 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28931 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28938 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28941 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28943 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28945 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28947 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28950 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28956 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28957 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28958 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28960 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28962 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28975 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28979 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28980 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28984 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29043 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29053 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29063 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29161 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29235 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29284 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29358 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29398 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29404 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29462 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29469 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29471 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29491 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29492 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29493 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29495 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29498 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29499 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29545 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29560 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29564 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29570 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29576 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29622 | 1 | — | 0450-conversion.js |
| fuelFrom | 29623 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29626 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29645 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29647 | 5 | — | 0460-statistics-1.js |
| statNum | 29653 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29668 | 5 | — | 0460-statistics-1.js |
| statVal | 29677 | 4 | — | 0460-statistics-1.js |
| statPlain | 29689 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29700 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29712 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29724 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29737 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29744 | 4 | — | 0460-statistics-1.js |
| statMedian | 29754 | 1 | — | 0460-statistics-1.js |
| statSum | 29758 | 5 | — | 0460-statistics-1.js |
| statOne | 29764 | 17 | — | 0460-statistics-1.js |
| allSame | 29784 | 1 | — | 0460-statistics-1.js |
| statLine | 29787 | 17 | — | 0460-statistics-1.js |
| statR2 | 29806 | 10 | — | 0460-statistics-1.js |
| statModels | 29817 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29934 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29947 | 21 | — | 0460-statistics-1.js |
| slipKey | 29996 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29998 | 155 | — | 0460-statistics-1.js |
| importDecode | 30168 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30185 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30206 | 7 | — | 0460-statistics-1.js |
| importParse | 30214 | 33 | — | 0460-statistics-1.js |
| importFailText | 30247 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30258 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30273 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30348 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30372 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30378 | 2 | — | 0460-statistics-1.js |
| noteWord | 30382 | 1 | — | 0460-statistics-1.js |
| noteUses | 30384 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30398 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31072 | 9 | — | 0460-statistics-1.js |
| DISTS | 31082 | 7 | — | 0460-statistics-1.js |
| distCheck | 31091 | 7 | — | 0460-statistics-1.js |
| distPdf | 31099 | 14 | — | 0460-statistics-1.js |
| distMoments | 31134 | 7 | — | 0470-statistics-2.js |
| distRange | 31141 | 8 | — | 0470-statistics-2.js |
| distExpr | 31155 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31172 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31215 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31243 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31259 | 8 | — | 0470-statistics-2.js |
| tickNum | 31267 | 1 | — | 0470-statistics-2.js |
| binStep | 31271 | 10 | — | 0470-statistics-2.js |
| statPoly | 31282 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31303 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31305 | 1 | — | 0470-statistics-2.js |
| statsNow | 31311 | 1 | — | 0470-statistics-2.js |
| statsWith | 31318 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31330 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31353 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31367 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32109 | 5 | — | 0470-statistics-2.js |
| convertPane | 32116 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32123 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32547 | 1 | — | 0480-tools-1.js |
| toolMatches | 32548 | 6 | — | 0480-tools-1.js |
| toolTexts | 32559 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32572 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32581 | 4 | — | 0480-tools-1.js |
| toolMoment | 32590 | 1 | — | 0480-tools-1.js |
| toolCopy | 32591 | 1 | — | 0480-tools-1.js |
| toolKeep | 32592 | 1 | — | 0480-tools-1.js |
| toolMemo | 32594 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32595 | 1 | — | 0480-tools-1.js |
| itApi | 32596 | 8 | — | 0480-tools-1.js |
| loadCAD | 32605 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32611 | 4 | — | 0480-tools-1.js |
| cadApi | 32615 | 12 | — | 0480-tools-1.js |
| openCAD | 32627 | 4 | — | 0480-tools-1.js |
| pickCad | 32633 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32658 | 8 | — | 0480-tools-1.js |
| cadArrived | 32666 | 26 | — | 0480-tools-1.js |
| loadAR | 32693 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32696 | 4 | — | 0480-tools-1.js |
| arApi | 32702 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32709 | 3 | — | 0480-tools-1.js |
| loadTech | 32715 | 4 | — | 0480-tools-1.js |
| jsonOf | 32719 | 1 | — | 0480-tools-1.js |
| techApi | 32720 | 23 | — | 0480-tools-1.js |
| openTech | 32743 | 3 | — | 0480-tools-1.js |
| openToolLine | 32747 | 1 | — | 0480-tools-1.js |
| itKindOf | 32752 | 15 | — | 0480-tools-1.js |
| itWork | 32767 | 4 | — | 0480-tools-1.js |
| itPreview | 32772 | 8 | — | 0480-tools-1.js |
| itCommit | 32781 | 11 | — | 0480-tools-1.js |
| updateItBand | 32795 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32811 | 3 | — | 0480-tools-1.js |
| useTool | 32814 | 11 | — | 0480-tools-1.js |
| toolRow | 32825 | 5 | — | 0480-tools-1.js |
| openTools | 32830 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32896 | 2 | — | 0480-tools-1.js |
| PV | 32899 | 23 | — | 0480-tools-1.js |
| PHYS | 32924 | 144 | — | 0480-tools-1.js |
| sigDigits | 33069 | 8 | — | 0480-tools-1.js |
| sigRound | 33079 | 13 | — | 0480-tools-1.js |
| unitShow | 33093 | 1 | — | 0480-tools-1.js |
| supNum | 33094 | 1 | — | 0480-tools-1.js |
| unitDim | 33097 | 8 | — | 0480-tools-1.js |
| closedExpr | 33108 | 1 | — | 0480-tools-1.js |
| physValue | 33109 | 16 | — | 0480-tools-1.js |
| physParse | 33126 | 6 | — | 0480-tools-1.js |
| physSolve | 33133 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33175 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33370 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33371 | 1 | — | 0480-tools-1.js |
| prRng | 33374 | 5 | — | 0480-tools-1.js |
| prGcd | 33379 | 1 | — | 0480-tools-1.js |
| prQ | 33380 | 1 | — | 0480-tools-1.js |
| prQtext | 33381 | 1 | — | 0480-tools-1.js |
| prPoly | 33384 | 9 | — | 0480-tools-1.js |
| prMake | 33394 | 75 | — | 0480-tools-1.js |
| prSteps | 33470 | 1 | — | 0480-tools-1.js |
| prAsk | 33471 | 6 | — | 0480-tools-1.js |
| prAnswer | 33478 | 8 | — | 0480-tools-1.js |
| prParts | 33487 | 7 | — | 0480-tools-1.js |
| prJudge | 33495 | 23 | — | 0480-tools-1.js |
| prHint | 33519 | 11 | — | 0480-tools-1.js |
| prRedo | 33530 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33531 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33532 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33536 | 2 | — | 0480-tools-1.js |
| prIsIT | 33538 | 1 | — | 0480-tools-1.js |
| prSub | 33539 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33540 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33541 | 76 | — | 0480-tools-1.js |
| prAskIT | 33617 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33643 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33655 | 18 | — | 0480-tools-1.js |
| prHintIT | 33674 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33702 | 32 | — | 0480-tools-1.js |
| itGoName | 33850 | 6 | — | 0490-tools-2.js |
| itGo | 33856 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33861 | 23 | — | 0490-tools-2.js |
| openITIndex | 33884 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33898 | 13 | — | 0490-tools-2.js |
| prPrint | 33911 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33921 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34031 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34115 | 1 | — | 0490-tools-2.js |
| cardOf | 34124 | 1 | — | 0490-tools-2.js |
| levelName | 34125 | 1 | — | 0490-tools-2.js |
| openLearn | 34126 | 30 | — | 0490-tools-2.js |
| cardGraph | 34157 | 37 | — | 0490-tools-2.js |
| cardExample | 34198 | 18 | — | 0490-tools-2.js |
| cardSection | 34216 | 1 | — | 0490-tools-2.js |
| symLearned | 34233 | 1 | — | 0490-tools-2.js |
| symDictInto | 34234 | 25 | — | 0490-tools-2.js |
| symExample | 34263 | 7 | — | 0490-tools-2.js |
| symSlider | 34271 | 28 | — | 0490-tools-2.js |
| openSymCard | 34300 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34327 | 33 | — | 0490-tools-2.js |
| openCard | 34361 | 34 | — | 0490-tools-2.js |
| autoArgs | 34396 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34406 | 27 | — | 0490-tools-2.js |
| keyWhere | 34437 | 8 | — | 0490-tools-2.js |
| howShown | 34445 | 1 | — | 0490-tools-2.js |
| howGo | 34446 | 1 | — | 0490-tools-2.js |
| howRow | 34447 | 9 | — | 0490-tools-2.js |
| cardForLine | 34457 | 24 | — | 0490-tools-2.js |
| cardKeys | 34482 | 1 | — | 0490-tools-2.js |
| cardHow | 34487 | 7 | — | 0490-tools-2.js |
| lsE | 34495 | 1 | — | 0490-tools-2.js |
| lsS | 34496 | 1 | — | 0490-tools-2.js |
| ownText | 34498 | 1 | — | 0490-tools-2.js |
| lessonFill | 34509 | 10 | — | 0490-tools-2.js |
| prHow | 34521 | 1 | — | 0490-tools-2.js |
| unitSheet | 34524 | 10 | — | 0490-tools-2.js |
| newestLine | 34537 | 1 | — | 0490-tools-2.js |
| openToolId | 34538 | 1 | — | 0490-tools-2.js |
| open3dTry | 34539 | 7 | — | 0490-tools-2.js |
| needLine | 34546 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34547 | 36 | — | 0490-tools-2.js |
| openAppCard | 34583 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34602 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34607 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34615 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34627 | 8 | — | 0500-lists.js |
| openLists | 34635 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34645 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34712 | 2 | — | 0510-result-actions.js |
| copyActs | 34714 | 1 | — | 0510-result-actions.js |
| valueSheet | 34715 | 6 | — | 0510-result-actions.js |
| resultSheet | 34729 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34742 | 7 | — | 0510-result-actions.js |
| keepResult | 34756 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34931 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35139 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35181 | 1 | — | 0520-settings.js |
| updateChips | 35182 | 12 | — | 0520-settings.js |
| fitBar | 35202 | 6 | — | 0520-settings.js |
| fitEntry | 35227 | 25 | — | 0520-settings.js |
| fieldInSight | 35254 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35264 | 10 | — | 0520-settings.js |
| precisionOther | 35275 | 6 | — | 0520-settings.js |
| cycle | 35281 | 7 | — | 0520-settings.js |
| quickNow | 35292 | 1 | — | 0520-settings.js |
| quickSheet | 35293 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35315 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35337 | 5 | — | 0530-about.js |
| shareApp | 35343 | 6 | — | 0530-about.js |
| sendFeedback | 35351 | 9 | — | 0530-about.js |
| openAbout | 35360 | 51 | — | 0530-about.js |
| loadLicenses | 35412 | 10 | — | 0530-about.js |
| openLicenses | 35422 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35451 | 1 | — | 0540-pro.js |
| proPrompt | 35457 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35494 | 5 | — | 0540-pro.js |
| openTerms | 35502 | 1 | — | 0540-pro.js |
| cautionLine | 35508 | 4 | — | 0540-pro.js |
| joinSentences | 35513 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35518 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35530 | 1 | — | 0540-pro.js |
| PRO_LINE | 35532 | 24 | — | 0540-pro.js |
| PRO_INFO | 35557 | 32 | — | 0540-pro.js |
| proFeatures | 35593 | 7 | — | 0540-pro.js |
| proIco | 35623 | 6 | — | 0540-pro.js |
| freeFeatures | 35630 | 6 | — | 0540-pro.js |
| openPro | 35636 | 7 | — | 0540-pro.js |
| proStrip | 35647 | 18 | — | 0540-pro.js |
| fillPro | 35665 | 78 | — | 0540-pro.js |
| buyPro | 35743 | 4 | — | 0540-pro.js |
| restorePro | 35747 | 5 | — | 0540-pro.js |
| proChanged | 35753 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35769 | 30 | — | 0550-export.js |
| plainNumber | 35804 | 4 | — | 0550-export.js |
| clearHistImport | 35816 | 4 | histImport | 0550-export.js |
| importHistory | 35820 | 6 | histImport | 0550-export.js |
| csvContext | 35841 | 6 | — | 0550-export.js |
| readContext | 35847 | 13 | — | 0550-export.js |
| mapSnapshot | 35860 | 1 | — | 0550-export.js |
| fitFormOk | 35865 | 1 | — | 0550-export.js |
| histArith | 35866 | 1 | — | 0550-export.js |
| histValueOk | 35867 | 1 | — | 0550-export.js |
| saysExact | 35870 | 1 | — | 0550-export.js |
| keptValueOk | 35871 | 1 | — | 0550-export.js |
| histDec | 35879 | 1 | — | 0550-export.js |
| histKindCell | 35887 | 1 | — | 0550-export.js |
| histValueCell | 35895 | 1 | — | 0550-export.js |
| histSolFits | 35898 | 9 | — | 0550-export.js |
| histValueFits | 35910 | 21 | — | 0550-export.js |
| histToolFromFile | 35935 | 15 | — | 0550-export.js |
| exprForm | 35954 | 1 | — | 0550-export.js |
| histKeyExpr | 35955 | 1 | — | 0550-export.js |
| histFromComma | 35957 | 7 | — | 0550-export.js |
| histFromFile | 35968 | 6 | — | 0550-export.js |
| histExprFromFile | 35977 | 4 | — | 0550-export.js |
| histMinute | 35983 | 1 | — | 0550-export.js |
| histFileSame | 35996 | 23 | — | 0550-export.js |
| histAnswerKey | 36022 | 6 | — | 0550-export.js |
| histSameLine | 36031 | 2 | — | 0550-export.js |
| renumberRead | 36037 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36052 | 6 | — | 0550-export.js |
| parseHistoryFile | 36059 | 94 | — | 0550-export.js |
| histCsvKey | 36178 | 1 | — | 0550-export.js |
| readHistoryFile | 36187 | 85 | histPinned | 0550-export.js |
| historyFileText | 36276 | 1 | — | 0550-export.js |
| exportHistory | 36279 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36310 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36315 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36323 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36333 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36339 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36348 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36366 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36396 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36419 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36426 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36463 | 7 | — | 0570-back-pause.js |
| resetKeys | 36474 | 5 | — | 0570-back-pause.js |
| resetSheet | 36479 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36504 | 12 | — | 0570-back-pause.js |
| undoReady | 36518 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36522 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36524 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36527 | 7 | — | 0570-back-pause.js |
| resetAll | 36534 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36564 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36573 | 23 | — | 0570-back-pause.js |
| defsOf | 36596 | 1 | — | 0570-back-pause.js |
| namesGone | 36598 | 10 | — | 0570-back-pause.js |
| putBackLater | 36611 | 7 | — | 0570-back-pause.js |
| lostSheet | 36620 | 10 | — | 0570-back-pause.js |
| resetUndo | 36630 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36691 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36700 | 4 | — | 0570-back-pause.js |
| plainObj | 36704 | 1 | — | 0570-back-pause.js |
| keptInner | 36706 | 1 | — | 0570-back-pause.js |
| nameOk | 36708 | 1 | — | 0570-back-pause.js |
| textOk | 36709 | 1 | — | 0570-back-pause.js |
| defVarOk | 36710 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36711 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36714 | 2 | — | 0570-back-pause.js |
| backupValue | 36717 | 57 | — | 0570-back-pause.js |
| backupCheck | 36777 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36826 | 4 | — | 0570-back-pause.js |
| utf8Size | 36851 | 10 | — | 0570-back-pause.js |
| megabytes | 36861 | 1 | — | 0570-back-pause.js |
| groupedInt | 36862 | 1 | — | 0570-back-pause.js |
| backupOver | 36864 | 35 | — | 0570-back-pause.js |
| backupData | 36900 | 24 | — | 0570-back-pause.js |
| backupExport | 36924 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36961 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36975 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36993 | 13 | — | 0570-back-pause.js |
| backupArrived | 37007 | 7 | — | 0570-back-pause.js |
| backupSheet | 37015 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37045 | 1 | — | 0570-back-pause.js |
| defineEach | 37047 | 13 | — | 0570-back-pause.js |
| backupApply | 37060 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37111 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37112 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37145 | 3 | — | 0580-boot.js |
| activeSkin | 37148 | 1 | — | 0580-boot.js |
| skinFace | 37150 | 6 | — | 0580-boot.js |
| openSettingAt | 37157 | 8 | — | 0580-boot.js |
| openThemes | 37166 | 5 | — | 0580-boot.js |
| closeSkinTip | 37176 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37177 | 21 | skinTip | 0580-boot.js |
| tellBars | 37201 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37211 | 7 | — | 0580-boot.js |
| addKeyHint | 37219 | 4 | — | 0580-boot.js |
| syncKeyHints | 37223 | 6 | — | 0580-boot.js |
| fitKeyHints | 37231 | 13 | — | 0580-boot.js |
| applyTheme | 37245 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37276 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37300 | 19 | — | 0580-boot.js |
| chooseLanguage | 37322 | 5 | — | 0580-boot.js |
| langAutoLabel | 37328 | 5 | — | 0580-boot.js |
| langAutoNote | 37333 | 1 | — | 0580-boot.js |
| setLanguage | 37334 | 25 | — | 0580-boot.js |
| boot | 37383 | 29 | — | 0580-boot.js |
| startupMark | 37417 | 8 | — | 0580-boot.js |
| startEngine | 37425 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
